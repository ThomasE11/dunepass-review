const {isIP}=require('node:net');
module.exports = function route(req,res) {
  res.setHeader('Cache-Control','private, no-store, max-age=0');
  res.setHeader('Vercel-CDN-Cache-Control','no-store');
  res.setHeader('Content-Type','application/json; charset=utf-8');
  if(req.method!=='GET'){res.setHeader('Allow','GET');res.statusCode=405;return res.end('{}')}
  const h=req.headers;
  const ip=String(h['x-vercel-forwarded-for']||h['x-real-ip']||h['x-forwarded-for']||'').split(',')[0].trim();
  const country=h['x-vercel-ip-country'] || '';
  if(!isIP(ip)){res.statusCode=503;return res.end('{}')}
  res.end(JSON.stringify({ip,country:/^[A-Z]{2}$/.test(country)?country:null,family:isIP(ip)}))
}
