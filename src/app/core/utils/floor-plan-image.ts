export interface FloorPlanRoom {

    readonly name: string;
  
    readonly x: number;
  
    readonly y: number;
  
    readonly width: number;
  
    readonly height: number;
  
    readonly fill: string;
  
  }
  
  export function createFloorPlanImage(
    title: string,
    rooms: readonly FloorPlanRoom[]
  ): string {
  
    const escapeXml = (value: string): string =>
      value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
  
    const roomElements = rooms.map(room => `
  
      <g>
  
        <rect
          x="${room.x}"
          y="${room.y}"
          width="${room.width}"
          height="${room.height}"
          fill="${escapeXml(room.fill)}"
          stroke="#142D27"
          stroke-width="4"
        />
  
        <text
          x="${room.x + room.width / 2}"
          y="${room.y + room.height / 2 + 5}"
          text-anchor="middle"
          font-family="Arial, sans-serif"
          font-size="15"
          fill="#142D27">
  
          ${escapeXml(room.name)}
  
        </text>
  
      </g>
  
    `).join('');
  
    const svg = `
  
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="800"
        height="660"
        viewBox="0 0 800 660">
  
        <rect
          width="800"
          height="660"
          fill="#F7F5F0"
        />
  
        <text
          x="400"
          y="45"
          text-anchor="middle"
          font-family="Georgia, serif"
          font-size="28"
          fill="#142D27">
  
          ${escapeXml(title)}
  
        </text>
  
        <text
          x="400"
          y="72"
          text-anchor="middle"
          font-family="Arial, sans-serif"
          font-size="12"
          letter-spacing="2"
          fill="#8B6D38">
  
          CONCEPTUAL RESIDENCE LAYOUT
  
        </text>
  
        <g transform="translate(100, 100)">
  
          ${roomElements}
  
        </g>
  
        <line
          x1="100"
          y1="590"
          x2="700"
          y2="590"
          stroke="#C5A46D"
          stroke-width="1"
        />
  
        <text
          x="400"
          y="615"
          text-anchor="middle"
          font-family="Arial, sans-serif"
          font-size="13"
          fill="#646B65">
  
          Illustrative layout — Not to scale
  
        </text>
  
        <text
          x="400"
          y="638"
          text-anchor="middle"
          font-family="Arial, sans-serif"
          font-size="11"
          fill="#646B65">
  
          Demonstration purposes only
  
        </text>
  
      </svg>
  
    `;
  
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  
  }
  