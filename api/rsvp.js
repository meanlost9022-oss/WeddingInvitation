export default function handler(req,res){
  if(req.method!=='POST') return res.status(405).json({ok:false,message:'Method not allowed'})
  const {guestName,side,attending,guestCount,message}=req.body||{}
  if(!guestName || guestName.trim().length<2) return res.status(400).json({ok:false,message:'กรุณากรอกชื่อ'})
  if(!['bride','groom'].includes(side)) return res.status(400).json({ok:false,message:'side ไม่ถูกต้อง'})
  if(!['yes','no','maybe'].includes(attending)) return res.status(400).json({ok:false,message:'attending ไม่ถูกต้อง'})
  const count=Number(guestCount); if(!Number.isInteger(count)||count<1||count>10) return res.status(400).json({ok:false,message:'จำนวนแขก 1-10'})
  const record={id:'rsvp_'+Date.now(),guestName:guestName.trim().slice(0,100),side,attending,guestCount:count,message:String(message||'').slice(0,500),submittedAt:new Date().toISOString()}
  return res.status(200).json({ok:true,id:record.id})
}
