import './index.css'
import { wedding } from './data/wedding'
import Countdown from './components/Countdown'
import RSVP from './components/RSVP'
export default function App(){
  return <div className="wrap">
    <section><div className="mono">{wedding.coupleShort}</div>
    <p className="center">{wedding.parentsBride.join(' และ ')}<br/>และ<br/>{wedding.parentsGroom.join(' และ ')}</p>
    <p className="center">มีความยินดีขอเรียนเชิญท่านมาเป็นเกียรติ<br/>ในพิธีมงคลสมรสระหว่าง</p>
    <h1>{wedding.bride.full} ({wedding.bride.nick}) & {wedding.groom.full} ({wedding.groom.nick})</h1></section>
    <Countdown/>
    <section><p className="eyebrow">Order of the day</p><h2>กำหนดการ</h2><ul className="timeline">{wedding.schedule.map((s,i)=> s.group ? <li key={i} className="group">{s.group}</li> : <li key={i}><span className="time">{s.time}</span><span><b>{s.th}</b><br/><small>{s.en}</small></span></li>)}</ul></section>
    <section><p className="eyebrow">The Venue</p><h2>{wedding.venue.name}</h2><p className="center">{wedding.venue.address}<br/>{wedding.venue.time}</p><p className="center"><a className="btn btn-outline" href={wedding.venue.mapUrl} target="_blank" rel="noreferrer">เปิด Google Maps</a></p></section>
    <section><p className="eyebrow">Dress Code</p><h2>โทนสีเอิร์ธโทน</h2><div className="swatches">{wedding.dressCode.map(c=><i key={c} style={{background:c}}/>)}</div></section>
    <RSVP/>
    <section><p className="eyebrow">Our Moments</p><h2>ภาพของเรา</h2><div className="gallery">{wedding.gallery.map((src,i)=><img key={i} src={src} alt={`ภาพคู่ ${i+1}`} loading="lazy"/>)}</div></section>
    <footer><p>{wedding.coupleShort} · {wedding.dateLabel}</p><p>ขอบคุณที่มาร่วมเป็นส่วนหนึ่งในวันสำคัญของเรา</p></footer>
  </div>
}
