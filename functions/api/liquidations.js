export async function onRequest({ env }) {
  if (!env.CG_API_KEY) return new Response(JSON.stringify({error:"CG_API_KEY is not configured"}), {status:503,headers:{"content-type":"application/json"}});
  const url = "https://open-api-v4.coinglass.com/api/futures/liquidation/history?exchange=Binance&symbol=BTCUSDT&interval=4h&limit=6";
  const r = await fetch(url,{headers:{"CG-API-KEY":env.CG_API_KEY,"accept":"application/json"}});
  const body = await r.text();
  let parsed; try { parsed=JSON.parse(body); } catch { parsed={raw:body}; }
  return new Response(JSON.stringify({...parsed,interval:"4h"}),{status:r.status,headers:{"content-type":"application/json","cache-control":"public, max-age=240"}});
}