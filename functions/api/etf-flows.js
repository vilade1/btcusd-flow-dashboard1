export async function onRequest({ env }) {
  if (!env.SOSO_API_KEY) return new Response(JSON.stringify({error:"SOSO_API_KEY is not configured"}), {status:503,headers:{"content-type":"application/json"}});
  const url = "https://openapi.sosovalue.com/openapi/v1/etfs/summary-history?symbol=BTC&country_code=US&limit=30";
  const r = await fetch(url,{headers:{"x-soso-api-key":env.SOSO_API_KEY,"accept":"application/json"}});
  const body = await r.text();
  return new Response(body,{status:r.status,headers:{"content-type":"application/json","cache-control":"public, max-age=300"}});
}