import React,{useEffect,useState,useRef} from 'react'
import {Search,Heart,X,ArrowUpRight,Scale,Maximize2} from 'lucide-react'
import db from './catalog.json'
type Product=typeof db[number]
type Translate=(a:string,b:string,c:string)=>string
const key=(v:string)=>v.toLowerCase().replace(/plus/g,'+').replace(/\+/g,'plus').replace(/splendour/g,'splendor').replace(/[^a-z0-9]/g,'')
const list=(values:string[])=>Array.from(new Set(values)).sort()
function read(k:string):string[]{try{return JSON.parse(localStorage.getItem(k)||'[]')}catch{return []}}
export default function Finder({tr:t,cat,ask}:{tr:Translate,cat:number,ask:(a:number,m:string)=>void}){
 const [q,Q]=useState(''),[brand,B]=useState(''),[ah,A]=useState(''),[sort,S]=useState(''),[view,V]=useState(''),[fav,F]=useState<string[]>([]),[compare,C]=useState<string[]>([]),[seen,R]=useState<string[]>([]),[p,P]=useState<Product>(),[zoom,Z]=useState(false),[year,Y]=useState(''),[make,M]=useState(''),[type,T]=useState(String(cat)),[hint,H]=useState(false)
 const dialog=useRef<HTMLDialogElement>(null)
 useEffect(()=>{F(read('likes'));C(read('compare'));R(read('seen'));Q(new URLSearchParams(location.search).get('q')||'')},[])
 function save(k:string,a:string[],set:(v:string[])=>void){set(a);localStorage.setItem(k,JSON.stringify(a))}
 function toggle(k:string,a:string[],id:string,set:(v:string[])=>void){save(k,a.includes(id)?a.filter(x=>x!==id):[...a,id],set)}
 const base=db.filter(d=>type==='-1'||d.cat===+type)
 const cars=list(base.flatMap(d=>d.vehicles)),makes=list(cars.map(v=>v.split(' ')[0]))
 const variants=cars.filter(v=>!make||v.startsWith(make+' '))
 const match=(v:string)=>q.trim().split(/\s+/).every(word=>key(v).includes(key(word)))||key(v).includes(key(q))
 const labels=[t('All','அனைத்தும்','सभी'),t('Saved','விருப்பம்','पसंदीदा'),t('Compare','ஒப்பிடு','तुलना'),t('Recent','சமீபத்தில்','हाल में')]
 const items=base.filter(d=>(!brand||d.name.startsWith(brand))&&(!ah||d.ah===+ah)&&(!make||d.vehicles.some(v=>variants.includes(v)))&&(!view||({likes:fav,compare,seen} as Record<string,string[]>)[view].includes(d.id))&&(!q.trim()||!!key(q)&&(match(d.name)||d.vehicles.some(match)))).sort((a,b)=>sort==='ah'?a.ah-b.ah:sort==='w'?b.months-a.months:sort==='name'?a.name.localeCompare(b.name):view==='seen'?seen.indexOf(a.id)-seen.indexOf(b.id):0)
 function reset(){B('');A('');M('');Q('');S('');T(String(cat));V('');Y('');H(false)}
 const note=t('Manufacturer listings are a shortlist. Confirm year, variant, size and terminal layout with the shop. ES = electric start, KS = kick start.','ஆண்டு, வேரியண்ட், அளவு மற்றும் முனைய அமைப்பைக் கடையில் உறுதி செய்யுங்கள். ES = செல்ஃப் ஸ்டார்ட், KS = கிக் ஸ்டார்ட்.','वर्ष, वेरिएंट, आकार और टर्मिनल की पुष्टि दुकान से करें। ES = इलेक्ट्रिक स्टार्ट, KS = किक स्टार्ट।')
 function show(d:Product){P(d);Z(false);save('seen',[d.id,...seen.filter(id=>id!==d.id)].slice(0,12),R);dialog.current?.showModal()}
 const warranty=t('months*','மாதங்கள்*','महीने*')
 const details=(d:Product)=><>{d.price&&<strong>₹ {d.price}</strong>}{d.stock&&<small>{d.stock}</small>}<strong>12 V · {d.ah} Ah</strong><small>{d.details}</small><small>{d.months} {warranty} · {d.cat===1?t('Car','கார்','कार'):d.name.startsWith('Exide Xplore')?'VRLA':t('Two-wheeler','இருசக்கரம்','दो पहिया')}</small></>
 const suggestions=list([...variants,...base.map(d=>d.name)]).filter(match).slice(0,7)
 const enquiry=t('Get price','விலை கேட்க','कीमत पूछें')
 return <div className="finder">
 <div className="flex justify-between flex-wrap items-center gap-2"><h2>{cat===0?t('Bike & scooter batteries','பைக் மற்றும் ஸ்கூட்டர் பேட்டரிகள்','बाइक और स्कूटर बैटरी'):cat===1?t('Car batteries','கார் பேட்டரிகள்','कार बैटरी'):t('Find your battery','பேட்டரியைத் தேர்வு செய்க','अपनी बैटरी खोजें')}</h2><button className="link" onClick={reset}>{t('Reset','மீட்டமை','रीसेट')}</button></div>
 <div className="lookup"><Search/><input type="search" aria-label="Search battery" placeholder={t('Try Activa 6G, Swift, Amaron or XLTZ9','வாகனம், பிராண்ட் அல்லது பேட்டரி மாடல்','वाहन, ब्रांड या बैटरी मॉडल')} value={q} onChange={e=>{Q(e.target.value);H(true);V('')}} onFocus={()=>H(true)} onBlur={()=>setTimeout(()=>H(false),160)} onKeyDown={e=>{if(['Enter','Escape'].includes(e.key))H(false)}}/>
 {hint&&q&&suggestions.length>0&&<aside>{suggestions.map(v=><button key={v} onMouseDown={e=>e.preventDefault()} onClick={()=>{Q(v);H(false)}}>{v}</button>)}</aside>}</div>
 <div className="filters">
 {cat<0&&<select aria-label="Vehicle type" value={type} onChange={e=>{reset();T(e.target.value)}}><option value="-1">{labels[0]}</option><option value="0">{t('Bike','பைக்','बाइक')}</option><option value="1">{t('Car','கார்','कार')}</option></select>}
 <select aria-label="Make" value={make} onChange={e=>{M(e.target.value);Q('')}}><option value="">{t('Vehicle make','நிறுவனம்','निर्माता')}</option>{makes.map(v=><option key={v}>{v}</option>)}</select>
 {make&&<select aria-label="Vehicle" value={variants.includes(q)?q:''} onChange={e=>Q(e.target.value)}><option value="">{t('Model / variant','வகை','मॉडल')}</option>{variants.map(v=><option key={v}>{v}</option>)}</select>}
 <select aria-label="Brand" value={brand} onChange={e=>B(e.target.value)}><option value="">{t('Brand','பிராண்ட்','ब्रांड')}</option>{list(base.map(d=>d.name.split(' ')[0])).map(v=><option key={v}>{v}</option>)}</select>
 <select aria-label="Capacity" value={ah} onChange={e=>A(e.target.value)}><option value="">Ah</option>{Array.from(new Set(base.map(d=>d.ah))).sort((a,b)=>a-b).map(n=><option value={n} key={n}>{n} Ah</option>)}</select>
 <select aria-label="Sort" value={sort} onChange={e=>S(e.target.value)}><option value="">{t('Sort','வரிசை','क्रम')}</option><option value="name">A–Z</option><option value="ah">Ah ↑</option><option value="w">{t('Warranty','உத்தரவாதம்','वारंटी')} ↓</option></select></div>
 <div className="flex gap-2 flex-wrap my-4">{['','likes','compare','seen'].map((v,k)=><button className="chip" key={v} aria-pressed={v===view} onClick={()=>{reset();V(v)}}>{labels[k]} {k===2?compare.length+'/3':k===1?fav.length:''}</button>)}</div>
 <p>{items.length} {t('results','முடிவுகள்','परिणाम')} · {note}</p>
 {!items.length&&<article><h3>{t('No confirmed match here','பொருத்தம் கிடைக்கவில்லை','मिलान उपलब्ध नहीं')}</h3><button className="btn" onClick={()=>ask(type==='1'?1:0,q||make)}>{t('Check with shop','கடையில் விசாரிக்க','दुकान से पूछें')}</button></article>}
 {view==='compare'&&items.length>0&&<button className="btn mb-4" onClick={()=>ask(items[0].cat,items.map(d=>d.name).join(' / '))}>{t('Request prices for selection','தேர்வுகளுக்கு விலை கேட்க','चुने हुए मॉडल की कीमत पूछें')}</button>}
 <div className="shelf">{items.map(d=><article key={d.id}><button className="photo" onClick={()=>show(d)}><img src={d.img} alt={d.name}/><Maximize2 size={17}/></button><button className="like" aria-label={'Save '+d.id} aria-pressed={fav.includes(d.id)} onClick={()=>toggle('likes',fav,d.id,F)}><Heart size={19} fill={fav.includes(d.id)?'#198252':'none'}/></button>
 <button onClick={()=>show(d)} className="pname">{d.name}</button>{details(d)}
 {(q||view==='compare')&&<small>{d.vehicles.filter(match).join(' · ')}</small>}
 <div className="flex justify-between items-center gap-2 mt-auto pt-4"><button className="link" onClick={()=>show(d)}>{t('View details','விவரங்கள்','विवरण')} <ArrowUpRight size={16}/></button><button aria-label={labels[2]+d.id} className="chip" disabled={!compare.includes(d.id)&&compare.length>=3} aria-pressed={compare.includes(d.id)} onClick={()=>toggle('compare',compare,d.id,C)}><Scale size={17}/></button></div></article>)}</div>
 <p>* {t('Total listed warranty may include pro-rata coverage. Stock and terms subject to dealer confirmation.','மொத்த உத்தரவாதத்தில் பகுதி ஈடும் இருக்கலாம். இருப்பு மற்றும் விதிகளைக் கடையில் கேட்கவும்.','कुल वारंटी में आनुपातिक कवर शामिल हो सकता है। स्टॉक व शर्तें दुकान से पूछें।')}</p>
 <dialog ref={dialog} className="spec">{p&&<><button className="float-right" aria-label="Close details" onClick={()=>dialog.current?.close()}><X/></button><h3>{p.name}</h3><button className="photo" onClick={()=>Z(!zoom)}><img style={{height:zoom?'60vh':200}} src={p.img} alt={p.name}/><Maximize2/></button>{details(p)}
 <p>{p.cat===1?t('Car starter battery. Match the case dimensions and terminal side with your existing battery.','கார் ஸ்டார்டர் பேட்டரி. அளவு மற்றும் முனையத்தின் பக்கத்தை சரிபார்க்கவும்.','कार स्टार्टिंग बैटरी। आकार और टर्मिनल की दिशा जाँचें।'):p.name.startsWith('Exide')?t('Valve-regulated lead-acid design for two-wheelers.','இருசக்கர வாகனங்களுக்கான VRLA வகை.','दो पहिया वाहनों के लिए VRLA तकनीक।'):t('Amaron Pro Rider series. Check the exact part code before replacement.','மாற்றுவதற்கு முன் பேட்டரி குறியீட்டைச் சரிபார்க்கவும்.','बदलने से पहले मॉडल कोड मिलाएँ।')}</p>
 <p>{p.vehicles.join(' · ')||note}</p><a target="_blank" rel="noreferrer" className="link" href={p.source}>{t('Manufacturer reference','நிறுவன விவரம்','निर्माता संदर्भ')} ↗</a><p>{note}</p>
 <input type="number" placeholder={t('Vehicle year for enquiry','வாகன ஆண்டு','वाहन वर्ष')} value={year} onChange={e=>Y(e.target.value)}/>
 <button className="btn" onClick={()=>{dialog.current?.close();ask(p.cat,[p.name,q,year].filter(Boolean).join(' · '))}}>{enquiry}</button></>}</dialog></div>
}
