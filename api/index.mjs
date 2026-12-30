const allowedHosts = [
    process.env.NG_ALLOWED_HOSTS,
    process.env.VERCEL_URL,
    process.env.VERCEL_BRANCH_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL
  ].filter(Boolean);
  
  if (allowedHosts.length > 0) {
    process.env.NG_ALLOWED_HOSTS = allowedHosts.join(',');
  }
  
  export default async function handler(req, res) {
    const { reqHandler } = await import(
      '../dist/property-showcase/server/server.mjs'
    );
  
    return reqHandler(req, res);
  }