import { useEffect, useState } from 'react'
import { wedding } from '../data/wedding'
export default function Countdown(){
  const calc=()=>{ const diff=new Date(wedding.targetDate)-new Date(); if(diff<=0) return {d:0,h:0,m:0,s:0}; return {d:Math.floor(diff/86400000),h:Math.floor(diff/3600000)%24,m:Math.floor(diff/60000)%60,s:Math.floor(diff/1000)%60} }
  const [t,setT]=useState(calc)
  useEffect(()=>{ const id=setInterval(()=>setT(calc()),1000); return ()=>clearInterval(id) },[])
  const Item=({v,l})=>(<div><b>{String(v).padStart(2,'0')}</b><span>{l}</span></div>)
  return <section><p className="eyebrow">Save The Date</p><h2>{wedding.dateLabel}</h2><div className="count"><Item v={t.d} l="วัน"/><Item v={t.h} l="ชั่วโมง"/><Item v={t.m} l="นาที"/><Item v={t.s} l="วินาที"/></div></section>
}
