module.exports = (request, response) => {
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  response.setHeader('Cache-Control', 'private, no-store, max-age=0');
  response.setHeader('Vercel-CDN-Cache-Control', 'no-store');
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.setHeader('Allow', 'GET, HEAD');
    response.statusCode = 405;
    response.end(JSON.stringify({ error: 'Method not allowed' }));
    return;
  }
  const rawCountry = request.headers['x-vercel-ip-country'];
  const country = typeof rawCountry === 'string' ? rawCountry.trim().toUpperCase() : '';
  const knownCountry = /^[A-Z]{2}$/.test(country) && country !== 'XX';
  const locale = knownCountry ? (country === 'BR' ? 'pt-BR' : 'en-US') : null;
  response.statusCode = 200;
  response.end(request.method === 'HEAD' ? '' : JSON.stringify({ locale }));
};
