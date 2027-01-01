import {Reviews,useReviews} from './Reviews'
import Booking from './Booking'
import Finder from './Finder'
import hindi from './hi.json'
const categories=['bike-batteries', 'car-batteries', 'home-batteries', 'office-backup', 'inverters', 'annual-maintenance']
import Head from 'next/head'
import {useEffect,useState} from 'react'
import {MapPin,Phone,ArrowUpRight,ArrowRight,Calculator,Menu,X,Car,Motorbike,House,Building2,BatteryCharging,Wrench,Star,Languages,Share2,Printer,Zap,MessageCircle} from 'lucide-react'
import {motion} from 'motion/react'
import {PieChart,Pie,Cell} from 'recharts'
const maps='https://maps.app.goo.gl/cUBFdE2KCiJohu3q6',tel='tel:+919884048203'
const routes=['index','about','inverter-selector','calculator','finder'],url=(i:number)=>i?'/'+routes[i]+'/':'/'
const colors=['#155afa','#91c900','#ee8e25','#6532ce','#14aaa1','#e54572','#40748c','#705232','#a94695','#286622']
function WhatsApp({message}:{message:string}){
 return <a href={'https://wa.me/?text='+encodeURIComponent(message)} target="_blank" rel="noopener noreferrer" className="link my-3"><MessageCircle size={19}/>WhatsApp ↗</a>
}
function share(text:string){
 if(navigator.share) navigator.share({text}).catch(()=>{})
 else window.prompt('Copy / நகலெடுக்கவும் / कॉपी करें',text)
}
export default function Site({page}:{page:string}){
 const [lang,T]=useState('en'),[model,B]=useState(''),[menu,M]=useState(false),[topic,Q]=useState(-1),[msg,S]=useState('')
 useEffect(()=>{T(localStorage.lang || 'en')},[])
 useEffect(()=>{document.documentElement.lang=lang},[lang])
 const t=(en:string,tam:string)=>lang==='ta'?tam:lang==='hi'?(hindi as Record<string,string>)[en]||en:en,i=routes.indexOf(page),cat=categories.indexOf(page)
 const tr=(en:string,ta:string,hi:string)=>lang==='hi'?hi:lang==='ta'?ta:en
 const names=[t('Home','முகப்பு'),t('About Us','எங்களைப் பற்றி'),t('Inverter Selector','இன்வெர்ட்டர் தேர்வு'),t('Calculator','கால்குலேட்டர்'),tr('Battery Finder','பேட்டரி தேடல்','बैटरी खोजें')]
 const services=[t('Bike Batteries','பைக் பேட்டரிகள்'),t('Car Batteries','கார் பேட்டரிகள்'),t('Home Batteries','வீட்டு பேட்டரிகள்'),t('Office Backup','அலுவலக மின்சாரம்'),t('Inverters','இன்வெர்ட்டர்கள்'),t('Annual Maintenance','வருடாந்திர பராமரிப்பு')]
 const products=[
 ['Amaron AP-BTZ4L','Amaron AP-BTZ5L','Amaron AP-BTZ7L','Exide Xplore'],
 ['Exide Mileage ML55D23L','Exide Mileage ML75D23LBH','Exide Mileage ML85D26R'],
 [tr('Flat plate battery','தட்டையான தகடு பேட்டரி','फ्लैट प्लेट बैटरी'),tr('Short tubular battery','குறுகிய குழாய் பேட்டரி','शॉर्ट ट्यूबुलर बैटरी'),tr('Tall tubular battery','நீண்ட குழாய் பேட்டரி','टॉल ट्यूबुलर बैटरी')],
 [tr('Desktop UPS','கணினி UPS','कंप्यूटर UPS'),tr('Network backup','நெட்வொர்க் மின்காப்பு','नेटवर्क बैकअप'),tr('Office inverter system','அலுவலக இன்வெர்ட்டர்','ऑफिस इन्वर्टर')],
 [tr('Home sine wave inverter','வீட்டு சைன் அலை இன்வெர்ட்டர்','घरेलू साइन वेव इन्वर्टर'),tr('Inverter with battery','பேட்டரியுடன் இன்வெர்ட்டர்','बैटरी सहित इन्वर्टर'),tr('High capacity inverter','அதிக திறன் இன்வெர்ட்டர்','उच्च क्षमता इन्वर्टर')],
 [tr('Battery AMC','பேட்டரி பராமரிப்பு','बैटरी रखरखाव'),tr('Inverter AMC','இன்வெர்ட்டர் பராமரிப்பு','इन्वर्टर रखरखाव'),tr('Combined AMC','ஒருங்கிணைந்த பராமரிப்பு','संयुक्त रखरखाव')]
 ]
 const reviews=useReviews(i===0)
 const [ticket,change]=useState(0)
 function ask(k:number,m:string){Q(k);B(m);change(a=>a+1);document.querySelector<HTMLDialogElement>('#book')?.showModal()}
 const address='18/1, Abdul Farook Sahib Street, Mallika Nagar, Pallavaram, Chennai 600043'
 const logo=<a className="logo" href="/"><img src="/leaf.webp" width="34" alt=""/> <span>XELLENT<small>POWER SOLUTIONS</small></span></a>
 return <><Head><title>{i<0?services[cat]:names[i]} | Xellent Power Solutions • Pallavaram</title><link rel="icon" href="/leaf.webp"/><meta name="description" content="Bike and car batteries, home and office inverters and annual maintenance in Pallavaram, Chennai. Estimate your backup requirements."/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'Store',name:'Xellent Power Solutions',address,telephone:'+919884048203',hasMap:maps,openingHours:['Mo-Th 09:00-21:00','Fr 15:00-21:00','Sa 09:00-21:00','Su 10:00-21:00']})}}/></Head>
 <header><div className="wrap flex items-center justify-between">{logo}<nav className={menu?'open':''}>{names.map((n,k)=><a key={k} className={i===k?'active':''} href={url(k)}>{n}</a>)}<a href="#contact" onClick={()=>M(false)}>{t('Contact','தொடர்பு')}</a></nav>
 <div className="flex items-center gap-4"><select aria-label="Language" value={lang} onChange={e=>{localStorage.lang=e.target.value;T(e.target.value)}}><option value="en">English</option><option value="ta">தமிழ்</option><option value="hi">हिन्दी</option></select><a aria-label="Call Xellent" className="btn call" href={tel}><Phone size={17}/>{t('Call Now','அழைக்க')}</a><button aria-label="Menu" className="burger" onClick={()=>M(!menu)}>{menu?<X/>:<Menu/>}</button></div></div></header>
 <main>{i===4||cat===0||cat===1?<section className="wrap blockpad"><Finder tr={tr} cat={cat} ask={ask}/>{cat>=0&&<div className="max-w-sm mx-auto"><Viewer n={cat} label={tr('Rotate 3D battery','3D பேட்டரி','3D बैटरी')}/></div>}</section>:cat>=0?<section className="wrap blockpad"><a className="link" href="/#products">← {t('Products & Services','தயாரிப்புகள் மற்றும் சேவைகள்')}</a>
 <div className="catalog"><div><Viewer n={cat} label={tr("Rotate 3D battery","3D பேட்டரியைச் சுழற்றவும்","3D बैटरी घुमाएँ")}/><p>{tr('Illustrative image. Confirm availability, fit and price with the shop.','மாதிரிப் படம். இருப்பு, பொருத்தம் மற்றும் விலையைக் கடையில் உறுதிப்படுத்தவும்.','सांकेतिक चित्र। उपलब्धता, उपयुक्तता और कीमत दुकान से पूछें।')}</p></div>
 <div><h2>{services[cat]}</h2><p>{cat===5?t('Battery or inverter brand, model and service needed','பிராண்ட், மாடல் மற்றும் தேவையான சேவை'):tr('Choose an option to prepare an enquiry.','விசாரிக்க ஒரு வகையைத் தேர்வு செய்யவும்.','पूछताछ के लिए एक विकल्प चुनें।')}</p>
 {products[cat].map((m,j)=><button className="listing" key={j} onClick={()=>{ask(cat,m)}}><span>{m}<small>{t('Get a quote','விலை விசாரிக்க')}</small></span><ArrowUpRight/></button>)}</div></div>
 <div className="others">{services.map((n,k)=>cat!==k&&<a key={k} href={'/'+categories[k]+'/'}><Picture n={k}/>{n}</a>)}</div></section>:!i?<section className="hero"><div className="wrap"><a className="place" href={maps}><MapPin size={16}/>{t('Pallavaram, Chennai','பல்லாவரம், சென்னை')}</a>
 <h1>{t('Power for every','உங்கள் பயணத்திற்கும்')}<br/><em>{t('ride & home.','வீட்டிற்கும் சக்தி.')}</em></h1>
 <p>{t('Batteries, inverters and annual maintenance for two-wheelers, cars, homes and offices.','பைக், கார், வீடு மற்றும் அலுவலகங்களுக்கு பேட்டரிகள், இன்வெர்ட்டர்கள் மற்றும் வருடாந்திர பராமரிப்பு.')}</p>
 <form className="quick" action="/finder/"><input aria-label="Search vehicle" name="q" placeholder={tr('Search bike, car or battery model','வாகனம், பேட்டரி தேடுக','वाहन या बैटरी खोजें')}/><button aria-label="Find battery"><ArrowRight/></button></form><div className="flex flex-wrap gap-3"><a className="btn lime" href="#products">{t('Explore Products','தயாரிப்புகள்')} <ArrowRight size={19}/></a><a className="btn ghost" href={url(2)}><Zap size={18}/>{t('Find My Inverter','இன்வெர்ட்டர் தேர்வு')}</a></div>
 <Reviews data={reviews} tr={tr} small/></div></section>:i===1?<section className="wrap blockpad"><b>{names[1]}</b><h1>Xellent Power Solutions</h1><p>{t('Since 2021, our Pallavaram shop has helped riders, families and businesses choose batteries and plan for power cuts. We supply Luminous, Exide and Amaron batteries, along with inverters from leading Indian brands.','2021 முதல் பல்லாவரத்தில் வாகனங்கள், வீடுகள் மற்றும் நிறுவனங்களுக்கு Luminous, Exide, Amaron பேட்டரிகளையும் முன்னணி இந்திய நிறுவனங்களின் இன்வெர்ட்டர்களையும் வழங்குகிறோம்.')}</p>
 <div className="grid md:grid-cols-2 gap-6 my-8"><article><h3>{t('Choosing a replacement','பேட்டரி மாற்றம்')}</h3>{t('Bring your vehicle model, year and existing battery details. For a home or office, share your appliance list and backup hours so we can check compatibility before you buy.','வாகன மாடல், ஆண்டு, பழைய பேட்டரி விவரங்கள் அல்லது உங்கள் வீட்டு சாதனங்களின் பட்டியல் மற்றும் தேவையான மின்காப்பு நேரத்தைக் கொண்டு வாருங்கள்.')}</article><article><h3>{services[5]}</h3>{t('Ask about annual maintenance for your inverter or battery. Share the model, age and location for a quote covering service visits and costs.','இன்வெர்ட்டர் மற்றும் பேட்டரி பராமரிப்புக்கான கட்டணம் மற்றும் வருகைகள் பற்றி அறிய மாடல், வயது மற்றும் இடத்தைப் பகிரவும்.')}</article></div><a href={url(3)} className="btn"><Calculator/>{names[3]}</a></section>:<Tool t={t} guided={i===2} title={names[i]}/>}
 {i>=0&&i<2&&<section className="wrap blockpad" id="products"><b>{t('What we offer','எங்கள் சேவைகள்')}</b><div className="flex flex-wrap justify-between items-center gap-3 mb-7"><h2>{t('Products & Services','தயாரிப்புகள் மற்றும் சேவைகள்')}</h2><a className="link" href={url(3)}><Calculator size={19}/>{t('Calculate your power needs','மின் தேவை கணக்கிட')} <ArrowRight size={17}/></a></div>
 <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">{[Motorbike,Car,House,Building2,BatteryCharging,Wrench].map((Icon,k)=><a className="card" key={k} href={'/'+categories[k]+'/'}><Picture n={k}/><span>{services[k]}<ArrowUpRight size={20}/></span></a>)}</div>
 <div className="brands"><span>LUMINOUS</span><span>EXIDE</span><span>AMARON</span></div>
 <article className="flex flex-wrap gap-5 items-center justify-between"><div><h3>{t('How long will your backup last?','எவ்வளவு நேரம் மின்காப்பு கிடைக்கும்?')}</h3>{t('Select your appliances to size your inverter and battery.','உங்கள் சாதனங்களைத் தேர்வு செய்து கணக்கிடுங்கள்.')}</div><a className="btn" href={url(2)}>{names[2]} <ArrowRight size={18}/></a></article></section>}{i===0&&<Reviews data={reviews} tr={tr}/>}</main>
 <footer id="contact"><div className="wrap grid md:grid-cols-3 gap-8"><div><h3>Xellent Power Solutions</h3>{address}<a href={maps}>{t('Directions & Google reviews','வழி மற்றும் மதிப்புரைகள்')} ↗</a></div><div><h3>{t('Store hours','கடை நேரம்')}</h3>{t('Mon–Thu & Sat','திங்கள்–வியாழன், சனி')} · 9 AM – 9 PM<br/>{t('Friday','வெள்ளி')} · 3 PM – 9 PM<br/>{t('Sunday','ஞாயிறு')} · 10 AM – 9 PM</div><div><h3>{t('Get a quote','விலை விசாரிக்க')}</h3><a href={tel}>+91 98840 48203</a><button onClick={()=>ask(0,tr("Battery service","பேட்டரி சேவை","बैटरी सेवा"))}>{tr("Book a service","சேவை பதிவு","सेवा बुक करें")} ↗</button><br/><button onClick={()=>{ask(5,'')}}>{t('Request AMC quote','பராமரிப்பு கட்டணம்')} ↗</button></div></div></footer>
 <dialog id="book"><Booking key={ticket} tr={tr} product={model||services[topic]||''}/></dialog></>
}
function Tool({t,guided,title}:{t:(a:string,b:string)=>string,guided:boolean,title:string}){
 const watts=[9,75,100,200,65,250,15,20,40,0]
 const [q,Q]=useState(watts.map(()=>0)),[w,W]=useState(watts),[h,H]=useState(4),[v,V]=useState(12),[ah,A]=useState(150),[step,F]=useState(1),[use,U]=useState(0),[pref,P]=useState(1)
 const items=t('LED bulb|Fan|TV|Fridge|Laptop|Desktop|Wi-Fi|Tube light|CCTV|Other','எல்.இ.டி|மின்விசிறி|டிவி|குளிர்சாதனம்|மடிக்கணினி|கணினி|வைஃபை|குழல் விளக்கு|கேமரா|மற்றவை').split('|')
 const loads=q.map((n,k)=>({name:items[k],value:n*w[k],color:colors[k]})).filter(d=>d.value)
 const total=loads.reduce((s,d)=>s+d.value,0),ok=total>0&&q.every((n,k)=>!n||w[k]>0),va=Math.ceil(total*1.25/.8),capacity=Math.ceil(total*h/(v*.85*.8)),banks=Math.ceil(capacity/ah)
 const uses=t('Home|Office|Shop|Small business','வீடு|அலுவலகம்|கடை|சிறு தொழில்').split('|'),prefs=t('Budget|Balanced|Premium','சிக்கனம்|சமநிலை|பிரீமியம்').split('|')
 const results=[[t('Running load','மின் தேவை'),total+' W'],[t('Minimum inverter','குறைந்தபட்ச திறன்'),va+' VA'],[t('Battery bank','பேட்டரி தேவை'),capacity+' Ah / '+v+' V'],[t('12 V batteries (estimate)','12 V பேட்டரிகள்'),banks*v/12+' × '+ah+' Ah'],[t('Estimated runtime','மின்காப்பு நேரம்'),(v*ah*banks*.68/total).toFixed(1)+' h']]
 const choices=(a:string[],n:number,set:(k:number)=>void)=><div className="flex flex-wrap gap-2 my-4">{a.map((s,k)=><button key={k} aria-pressed={k===n} className="chip" onClick={()=>set(k)}>{s}</button>)}</div>
 const summary=['Xellent Power Solutions',...(guided?[uses[use],prefs[pref]]:[]),...loads.map(d=>d.name+' '+d.value+' W'),h+' h',...results.map(r=>r.join(' – ')),t('Please confirm suitable models and prices.','மாடல் மற்றும் விலை தெரிவிக்கவும்.')].join('\n')
 return <section className="wrap blockpad"><b>Xellent Power Solutions</b><h2>{title}</h2><div className="grid lg:grid-cols-2 gap-6 mt-7"><article>
 {guided&&<><b>{step} / 3</b>{step===1&&<><h3>{t('Where do you need backup?','எங்கு பயன்படுத்த வேண்டும்?')}</h3>{choices(uses,use,U)}</>}</>}
 {(!guided||step===2)&&<><h3>{t('Choose appliances','சாதனங்களைத் தேர்வு செய்க')}</h3><p>{t('Edit watts to match each appliance label.','சாதனத்தின் வாட் அளவை மாற்றலாம்.')}</p>
 {items.map((name,k)=><div className="row" key={k}><span>{name}</span><input aria-label={name+' watts'} type="number" min="0" max="50000" value={w[k]||''} onChange={e=>W(w.map((a,j)=>j===k?Math.max(0,Math.min(50000,+e.target.value)):a))}/> W
 <button aria-label={'Remove '+name} onClick={()=>Q(q.map((a,j)=>j===k?Math.max(0,a-1):a))}>−</button>{q[k]}<button aria-label={'Add '+name} onClick={()=>Q(q.map((a,j)=>j===k?Math.min(99,a+1):a))}>+</button></div>)}</>}
 {(!guided||step===3)&&<><h3 className="mt-5">{t('Backup duration','மின்காப்பு நேரம்')} · {h} h</h3><input type="range" min={1} max={12} aria-label="Hours" value={h} onChange={e=>H(+e.target.value)}/>
 {guided&&choices(prefs,pref,P)}{t('Bank voltage','மின்னழுத்தம்')}{choices(['12 V','24 V','48 V'],[12,24,48].indexOf(v),k=>V([12,24,48][k]))}
 {t('Each battery','ஒவ்வொரு பேட்டரி')}{choices(['100 Ah','150 Ah','200 Ah','250 Ah'],[100,150,200,250].indexOf(ah),k=>A([100,150,200,250][k]))}</>}
 <div className="flex gap-3 items-center my-4">{guided&&step>1&&<button className="chip" onClick={()=>F(step-1)}>{t('Back','முந்தைய')}</button>}{guided&&step<3&&<button className="btn" disabled={step===2&&!ok} onClick={()=>F(step+1)}>{t('Next','அடுத்து')} <ArrowRight/></button>}<button onClick={()=>location.reload()}>{t('Reset','மீட்டமை')}</button></div></article>
 <article aria-live="polite"><h3>{t('Your power estimate','உங்கள் மின் தேவை')}</h3>{!ok?<p>{t('Add an appliance and enter watts for each selected item.','சாதனங்களைச் சேர்த்து வாட் அளவை உள்ளிடவும்.')}</p>:<>
 <div className="flex flex-wrap items-center gap-4"><PieChart width={145} height={145}><Pie data={loads} dataKey="value" innerRadius={44} outerRadius={68} isAnimationActive={false}>{loads.map(d=><Cell key={d.name} fill={d.color}/>)}</Pie></PieChart><div>{loads.map(d=><div key={d.name}><span style={{color:d.color}}>●</span> {d.name} · {d.value} W</div>)}</div></div>
 {results.map(([a,c])=><div key={a} className="flex justify-between border-b border-slate-200 py-3 gap-3">{a}<strong>{c}</strong></div>)}
 {guided&&<p>{uses[use]} · {prefs[pref]} — {t('Ask for a pure sine wave inverter rated for at least','தூய சைன் அலை இன்வெர்ட்டர் கேட்கவும். குறைந்தது')} {va} VA / {total} W.</p>}
 <p>{t('Requested backup','தேவையான நேரம்')} · {h} h</p><p>{t('Estimate assumes 25% headroom, 0.8 power factor, 85% efficiency and 80% usable capacity. Confirm battery compatibility and motor starting surge with the shop.','25% கூடுதல் திறன், 0.8 திறன் காரணி, 85% செயல்திறன், 80% பயன்பாட்டின் அடிப்படையில் மதிப்பீடு. மோட்டார் தொடக்க மின்னோட்டம் மற்றும் பேட்டரி பொருத்தத்தை கடையில் சரிபார்க்கவும்.')}</p>
 <div className="flex gap-3 flex-wrap"><WhatsApp message={summary}/><button className="btn" onClick={()=>share(summary)}><Share2 size={17}/>{t('Share estimate','பகிரவும்')}</button><button className="link" onClick={()=>window.print()}><Printer size={18}/>{t('Print / Save PDF','PDF சேமிக்க')}</button></div></>}</article></div></section>
}

function Picture({n}:{n:number}){
 return <div className="picture" style={{backgroundPosition:(n%3)*50+'% '+Math.floor(n/3)*100+'%'}}/>
}
function Viewer({n,label}:{n:number,label:string}){
 const [show,set]=useState(false),[angle,turn]=useState(-30)
 return <div className="viewer">{!show?<Picture n={n}/>:<div className="stage" onPointerDown={e=>e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))turn(a=>a+e.movementX)}}>
 <div className="cell" style={{transform:'rotateX(-17deg) rotateY('+angle+'deg)'}}>{[0,90,180,270].map(a=><div key={a} style={{transform:'rotateY('+a+'deg) translateZ('+(a%180?90:50)+'px)',width:a%180?100:180,left:a%180?40:0}}>{a%180?'▥':<><img src="/leaf.webp" alt="" width={28}/>XELLENT</>}</div>)}<div className="lid"><span>+</span><span>−</span></div><div className="base"/></div>
 <input aria-label={label} type="range" min="-180" max="180" value={angle%360} onChange={e=>turn(+e.target.value)}/></div>}
 <button className="chip" aria-pressed={show} onClick={()=>set(!show)}>{show?'× ':'↻ '}{label}</button></div>
}
