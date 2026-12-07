import { NextResponse } from "next/server";
export async function POST(req: Request) {
 try {
  const {topic,tone,count,channels}=await req.json();
  const key=process.env.GEMINI_API_KEY;
  if(!key) return NextResponse.json({error:"GEMINI_API_KEY belum diisi di Vercel → Settings → Environment Variables."},{status:503});
  const model=process.env.GEMINI_MODEL||"gemini-2.5-flash";
  const prompt=`Bertindak sebagai ahli strategi konten media sosial. Buat ${count||5} ide konten untuk topik: ${topic}. Gaya: ${tone}. Platform: ${(channels||[]).join(", ")}. Jawab dalam bahasa Indonesia. Untuk setiap ide berikan judul, hook 3 detik, ringkasan skrip video vertikal, caption, CTA, hashtag, dan saran visual. Hindari klaim fakta tanpa verifikasi dan jangan meniru karya kreator tertentu.`;
  const response=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{temperature:0.8,maxOutputTokens:4096}})});
  const data=await response.json();
  if(!response.ok) return NextResponse.json({error:data.error?.message||"Gemini API gagal."},{status:response.status});
  const text=data.candidates?.[0]?.content?.parts?.map((p:{text?:string})=>p.text||"").join("\n")||"Tidak ada hasil teks dari Gemini.";
  return NextResponse.json({text});
 } catch { return NextResponse.json({error:"Permintaan tidak valid."},{status:400}); }
}
