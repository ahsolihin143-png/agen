import { NextResponse } from "next/server";
export async function POST(req: Request) {
 try {
  const url=process.env.N8N_WEBHOOK_URL;
  if(!url) return NextResponse.json({error:"N8N_WEBHOOK_URL belum diisi di Vercel."},{status:503});
  const payload=await req.json();
  const headers:Record<string,string>={"Content-Type":"application/json"};
  if(process.env.N8N_WEBHOOK_SECRET) headers["x-agen-secret"]=process.env.N8N_WEBHOOK_SECRET;
  const response=await fetch(url,{method:"POST",headers,body:JSON.stringify({...payload,source:"agen-vercel-dashboard",requestedAt:new Date().toISOString()})});
  const body=await response.text();
  if(!response.ok) return NextResponse.json({error:"n8n menolak permintaan: "+body.slice(0,300)},{status:502});
  return NextResponse.json({ok:true,response:body.slice(0,1000)});
 } catch { return NextResponse.json({error:"Gagal menghubungi webhook n8n."},{status:502}); }
}
