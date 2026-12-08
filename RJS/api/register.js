export default function handler(req,res) {
  if(req.method !== 'POST') return res.status(405).json({ok:false,message:'Method not allowed.'});
  let b=req.body;
  try { if(typeof b==='string') b=JSON.parse(b); } catch { return res.status(400).json({ok:false,message:'Invalid JSON.'}); }
  if(!b || typeof b.name!=='string' || b.name.trim().length<2 || b.name.trim().length>100 || typeof b.email!=='string' || b.email.length>254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email) || !['Strategy','Customer acquisition','Operations'].includes(b.focus) || b.consent!==true) return res.status(400).json({ok:false,message:'Check registration fields.'});
  return res.status(200).json({ok:true,message:'Sample registration received.'});
}
