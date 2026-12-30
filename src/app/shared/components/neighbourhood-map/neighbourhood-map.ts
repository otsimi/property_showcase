import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  effect,
  inject,
  input,
  output,
  signal,
  viewChild
} from '@angular/core';

import {
  LucideAngularModule,
  MapPin,
  LocateFixed,
  Maximize,
  Map,
  RefreshCw
} from 'lucide-angular';

import type * as Leaflet from 'leaflet';

import {
  GeoCoordinates,
  LocationMapMarker
} from '../../../core/models/location.model';

import {
  LOCATION_MAP_CONFIG,
  LOCATION_MARKER_COLORS,
  LOCATION_MARKER_SYMBOLS
} from '../../../core/constants/location-map.constants';

import {
  LOCATION_CATEGORY_LABELS
} from '../../../core/constants/location.constants';

@Component({

  selector: 'app-neighbourhood-map',

  standalone: true,

  imports: [
    LucideAngularModule
  ],

  templateUrl: './neighbourhood-map.html',

  styleUrl: './neighbourhood-map.scss',

  changeDetection:
    ChangeDetectionStrategy.OnPush

})
export class NeighbourhoodMap {

  // =============================================
  // DEPENDENCIES
  // =============================================

  private readonly destroyRef =
    inject(DestroyRef);

  // =============================================
  // INPUTS
  // =============================================

  readonly center =
    input<GeoCoordinates | null>(null);

  readonly markers =
    input<readonly LocationMapMarker[]>([]);

  readonly zoom =
    input<number>(
      LOCATION_MAP_CONFIG.defaultZoom
    );

  readonly enabled =
    input(false);

  readonly previewMode =
    input(false);

  readonly title =
    input('Explore the Neighbourhood');

  // =============================================
  // OUTPUTS
  // =============================================

  readonly markerSelected =
    output<LocationMapMarker>();

  // =============================================
  // ICONS
  // =============================================

  readonly MapPin = MapPin;

  readonly LocateFixed = LocateFixed;

  readonly Maximize = Maximize;

  readonly Map = Map;

  readonly RefreshCw = RefreshCw;

  // =============================================
  // VIEW REFERENCES
  // =============================================

  private readonly mapContainer =
    viewChild.required<
      ElementRef<HTMLDivElement>
    >('mapContainer');

  // =============================================
  // UI STATE
  // =============================================

  readonly loading = signal(false);

  readonly ready = signal(false);

  readonly mapError =
    signal<string | null>(null);

  readonly tileError = signal(false);

  private readonly browserReady =
    signal(false);

  // =============================================
  // LEAFLET REFERENCES
  // =============================================

  private leaflet:
    typeof Leaflet | null = null;

  private mapInstance:
    Leaflet.Map | null = null;

  private markerLayer:
    Leaflet.LayerGroup | null = null;

  private resizeObserver:
    ResizeObserver | null = null;

  private readonly markerRegistry =
    new globalThis.Map<
      string,
      Leaflet.Marker
    >();

  private initializationId = 0;

  private destroyed = false;

  // =============================================
  // CONSTRUCTOR
  // =============================================

  constructor() {

    // Runs only in the browser after rendering.

    afterNextRender(() => {

      this.browserReady.set(true);

    });

    // React to map availability.

    effect(() => {

      if (!this.browserReady()) {

        return;

      }

      const enabled = this.enabled();

      const center = this.center();

      if (
        !enabled ||
        !this.isValidCoordinates(center)
      ) {

        this.destroyMap();

        return;

      }

      if (
        !this.mapInstance &&
        !this.loading() &&
        !this.mapError()
      ) {

        void this.initializeMap();

      }

    });

    // React to marker changes.

    effect(() => {

      const markers = this.markers();

      if (!this.ready()) {

        return;

      }

      this.renderMarkers(markers);

    });

    // React to center and zoom changes.

    effect(() => {

      const center = this.center();

      const zoom = this.zoom();

      if (
        !this.ready() ||
        !this.mapInstance ||
        !this.isValidCoordinates(center)
      ) {

        return;

      }

      this.mapInstance.setView(

        [
          center.latitude,
          center.longitude
        ],

        this.normalizeZoom(zoom)

      );

    });

    // Release browser resources.

    this.destroyRef.onDestroy(() => {

      this.destroyed = true;

      this.destroyMap();

    });

  }

  // =============================================
  // MAP INITIALIZATION
  // =============================================

  private async initializeMap():
    Promise<void> {

    if (
      this.destroyed ||
      this.loading() ||
      this.mapInstance
    ) {

      return;

    }

    const initializationId =
      ++this.initializationId;

    this.loading.set(true);

    this.mapError.set(null);

    this.tileError.set(false);

    try {

      // Leaflet is imported only in the browser.

      const L = await import('leaflet');

      if (
        this.destroyed ||
        initializationId !==
          this.initializationId
      ) {

        return;

      }

      const center = this.center();

      if (
        !this.enabled() ||
        !this.isValidCoordinates(center)
      ) {

        return;

      }

      this.leaflet = L;

      const container =
        this.mapContainer().nativeElement;

      this.mapInstance = L.map(container, {

        center: [
          center.latitude,
          center.longitude
        ],

        zoom:
          this.normalizeZoom(this.zoom()),

        minZoom:
          LOCATION_MAP_CONFIG.minimumZoom,

        maxZoom:
          LOCATION_MAP_CONFIG.maximumZoom,

        zoomControl: true,

        scrollWheelZoom: false,

        attributionControl: true,

        keyboard: true

      });

      // =========================================
      // TILE LAYER
      // =========================================

      const tileLayer = L.tileLayer(

        LOCATION_MAP_CONFIG.tileUrl,

        {

          attribution:
            LOCATION_MAP_CONFIG.attribution,

          maxZoom:
            LOCATION_MAP_CONFIG.maximumZoom

        }

      );

      tileLayer.on('tileerror', () => {

        this.tileError.set(true);

      });

      tileLayer.on('load', () => {

        this.tileError.set(false);

      });

      tileLayer.addTo(this.mapInstance);

      // =========================================
      // MARKER LAYER
      // =========================================

      this.markerLayer = L.layerGroup()
        .addTo(this.mapInstance);

      // =========================================
      // RESPONSIVE MAP SIZE
      // =========================================

      if (
        typeof ResizeObserver !== 'undefined'
      ) {

        this.resizeObserver =
          new ResizeObserver(() => {

            this.mapInstance?.invalidateSize({

              pan: false

            });

          });

        this.resizeObserver.observe(
          container
        );

      }

      this.ready.set(true);

      this.mapInstance.invalidateSize();

    } catch (error) {

      if (
        !this.destroyed &&
        initializationId ===
          this.initializationId
      ) {

        this.destroyMap();

        this.mapError.set(
          'The interactive map could not be loaded.'
        );

        console.error(
          '[NeighbourhoodMap]',
          error
        );

      }

    } finally {

      if (
        !this.destroyed &&
        initializationId ===
          this.initializationId
      ) {

        this.loading.set(false);

      }

    }

  }

  // =============================================
  // MARKER RENDERING
  // =============================================

  private renderMarkers(
    markers: readonly LocationMapMarker[]
  ): void {

    const L = this.leaflet;

    const layer = this.markerLayer;

    if (!L || !layer) {

      return;

    }

    layer.clearLayers();

    this.markerRegistry.clear();

    for (const marker of markers) {

      if (
        !this.isValidCoordinates(
          marker.coordinates
        )
      ) {

        continue;

      }

      const icon =
        this.createMarkerIcon(marker);

      if (!icon) {

        continue;

      }

      const leafletMarker = L.marker(

        [
          marker.coordinates.latitude,
          marker.coordinates.longitude
        ],

        {

          icon,

          title: marker.title,

          alt: marker.title,

          keyboard: true,

          riseOnHover: true,

          zIndexOffset:
            marker.type === 'property'
              ? 1000
              : 0

        }

      );

      leafletMarker.bindPopup(

        this.createPopup(marker),

        {
          maxWidth: 280,
          minWidth: 180
        }

      );

      leafletMarker.on('click', () => {

        this.markerSelected.emit(marker);

      });

      leafletMarker.addTo(layer);

      this.markerRegistry.set(

        marker.id,

        leafletMarker

      );

    }

  }

  // =============================================
  // CUSTOM MARKER ICON
  // =============================================

  private createMarkerIcon(
    marker: LocationMapMarker
  ): Leaflet.DivIcon | null {

    const L = this.leaflet;

    if (!L) {

      return null;

    }

    const isProperty =
      marker.type === 'property';

    const color = isProperty

      ? '#142D27'

      : marker.category

        ? LOCATION_MARKER_COLORS[
            marker.category
          ]

        : '#527366';

    const symbol = isProperty

      ? '&#8962;'

      : marker.category

        ? LOCATION_MARKER_SYMBOLS[
            marker.category
          ]

        : '&#8226;';

    const size =
      isProperty ? 48 : 36;

    const markerClass = isProperty

      ? 'property-map-pin property-map-pin-main'

      : 'property-map-pin';

    return L.divIcon({

      className:
        'property-map-marker-wrapper',

      html: `
        <div
          class="${markerClass}"
          style="--marker-color: ${color}"
          aria-hidden="true">
          <span>${symbol}</span>
        </div>
      `,

      iconSize: [
        size,
        size + 8
      ],

      iconAnchor: [
        size / 2,
        size + 8
      ],

      popupAnchor: [
        0,
        -(size + 5)
      ]

    });

  }

  // =============================================
  // SAFE POPUP CONTENT
  // =============================================

  private createPopup(
    marker: LocationMapMarker
  ): HTMLElement {

    const container =
      document.createElement('div');

    container.className =
      'property-map-popup';

    const category =
      document.createElement('span');

    category.className =
      'property-map-popup-category';

    category.textContent =
      marker.type === 'property'

        ? 'Property'

        : marker.category

          ? LOCATION_CATEGORY_LABELS[
              marker.category
            ]

          : 'Neighbourhood';

    const heading =
      document.createElement('h3');

    heading.textContent = marker.title;

    container.append(
      category,
      heading
    );

    if (
      marker.isPreview ||
      this.previewMode()
    ) {

      const disclosure =
        document.createElement('p');

      disclosure.className =
        'property-map-popup-disclaimer';

      disclosure.textContent =
        'Illustrative marker only. Actual location is unconfirmed.';

      container.appendChild(
        disclosure
      );

    }

    return container;

  }

  // =============================================
  // FOCUS ON MARKER
  // =============================================

  focusMarker(id: string): boolean {

    const map = this.mapInstance;

    const marker =
      this.markerRegistry.get(id);

    if (!map || !marker) {

      return false;

    }

    map.setView(

      marker.getLatLng(),

      Math.max(

        map.getZoom(),

        LOCATION_MAP_CONFIG.focusZoom

      ),

      {
        animate: false
      }

    );

    marker.openPopup();

    return true;

  }

  // =============================================
  // RESET MAP
  // =============================================

  resetView(): void {

    const center = this.center();

    if (
      !this.mapInstance ||
      !this.isValidCoordinates(center)
    ) {

      return;

    }

    this.mapInstance.closePopup();

    this.mapInstance.setView(

      [
        center.latitude,
        center.longitude
      ],

      this.normalizeZoom(this.zoom()),

      {
        animate: false
      }

    );

  }

  // =============================================
  // FIT ALL VISIBLE MARKERS
  // =============================================

  fitAllMarkers(): void {

    const L = this.leaflet;

    const map = this.mapInstance;

    if (!L || !map) {

      return;

    }

    const positions = [

      ...this.markerRegistry.values()

    ].map(

      marker => marker.getLatLng()

    );

    if (positions.length === 0) {

      this.resetView();

      return;

    }

    map.closePopup();

    map.fitBounds(

      L.latLngBounds(positions),

      {

        padding: [

          LOCATION_MAP_CONFIG.fitBoundsPadding,

          LOCATION_MAP_CONFIG.fitBoundsPadding

        ],

        maxZoom:
          LOCATION_MAP_CONFIG.focusZoom,

        animate: false

      }

    );

  }

  // =============================================
  // RETRY
  // =============================================

  retryMap(): void {

    this.mapError.set(null);

    this.tileError.set(false);

    if (
      this.browserReady() &&
      this.enabled()
    ) {

      this.destroyMap();

      void this.initializeMap();

    }

  }

  // =============================================
  // CLEANUP
  // =============================================

  private destroyMap(): void {

    ++this.initializationId;

    this.resizeObserver?.disconnect();

    this.resizeObserver = null;

    this.markerRegistry.clear();

    this.markerLayer?.clearLayers();

    this.markerLayer = null;

    this.mapInstance?.remove();

    this.mapInstance = null;

    this.leaflet = null;

    this.ready.set(false);

    this.loading.set(false);

    this.tileError.set(false);

  }

  // =============================================
  // COORDINATE VALIDATION
  // =============================================

  private isValidCoordinates(
    coordinates: GeoCoordinates | null
  ): coordinates is GeoCoordinates {

    if (!coordinates) {

      return false;

    }

    const {
      latitude,
      longitude
    } = coordinates;

    return (

      Number.isFinite(latitude) &&

      Number.isFinite(longitude) &&

      latitude >= -90 &&

      latitude <= 90 &&

      longitude >= -180 &&

      longitude <= 180

    );

  }

  // =============================================
  // ZOOM VALIDATION
  // =============================================

  private normalizeZoom(
    zoom: number
  ): number {

    if (!Number.isFinite(zoom)) {

      return LOCATION_MAP_CONFIG.defaultZoom;

    }

    return Math.min(

      LOCATION_MAP_CONFIG.maximumZoom,

      Math.max(

        LOCATION_MAP_CONFIG.minimumZoom,

        Math.round(zoom)

      )

    );

  }

}