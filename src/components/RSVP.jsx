import { useState } from 'react'
export default function RSVP(){
  const [form,setForm]=useState({guestName:'',side:'bride',attending:'yes',guestCount:1,message:''})
  const [status,setStatus]=useState(''); const [loading,setLoading]=useState(false)
  const submit=async(e)=>{ e.preventDefault(); if(!form.guestName.trim()){ setStatus('กรุณากรอกชื่อ-นามสกุล'); return }
    setLoading(true); setStatus('กำลังบันทึก...')
    try{ const res=await fetch('/api/rsvp',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...form,submittedAt:new Date().toISOString()})}); const data=await res.json(); if(!res.ok) throw new Error(data.message); setStatus('ขอบคุณที่ตอบรับ เราบันทึกข้อมูลของคุณแล้ว'); setForm({guestName:'',side:'bride',attending:'yes',guestCount:1,message:''}) }catch{ setStatus('ส่งไม่สำเร็จ กรุณาลองใหม่อีกครั้ง') } finally{ setLoading(false) } }
  const on=(k)=>(e)=>setForm({...form,[k]:e.target.value})
  return <section><p className="eyebrow">Kindly Reply</p><h2>ตอบรับการเข้าร่วมงาน</h2><p className="center">เพื่อให้เราได้เตรียมการต้อนรับแขกคนสำคัญอย่างท่านได้อย่างเต็มที่</p>
  <form onSubmit={submit}>
    <label>ชื่อ-นามสกุล *</label><input value={form.guestName} onChange={on('guestName')} placeholder="ชื่อ-นามสกุล"/>
    <label>ท่านเป็นแขกฝ่าย</label><select value={form.side} onChange={on('side')}><option value="bride">เจ้าสาว</option><option value="groom">เจ้าบ่าว</option></select>
    <label>การเข้าร่วมงาน</label><select value={form.attending} onChange={on('attending')}><option value="yes">มาร่วมงานได้</option><option value="no">ไม่สะดวกมาร่วมงาน</option><option value="maybe">ยังไม่แน่ใจ</option></select>
    <label>จำนวนแขก (รวมตัวท่าน)</label><input type="number" min="1" max="10" value={form.guestCount} onChange={on('guestCount')}/>
    <label>ข้อความถึงบ่าวสาว</label><textarea rows="3" value={form.message} onChange={on('message')} placeholder="ยินดีด้วยนะ..."/>
    <button className="btn" style={{width:'100%'}} disabled={loading}>{loading?'กำลังส่ง...':'ส่งคำตอบรับ'}</button>
    {status && <p className="center" role="status" style={{marginTop:14}}>{status}</p>}
  </form></section>
}
