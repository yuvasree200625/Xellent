import {useRef,useState} from 'react'
import {MapPin,X} from 'lucide-react'
export default function Booking({tr:t,product}:{tr:(a:string,b:string,c:string)=>string,product:string}){
 const [pin,set]=useState(''),[busy,B]=useState(false),[error,E]=useState(false),[msg,S]=useState('')
 const seq=useRef(0)
 function locate(){
 const id=++seq.current
 S('');E(false);B(true)
 function fail(){if(id===seq.current){E(true);B(false)}}
 if(!navigator.geolocation)return fail()
 navigator.geolocation.getCurrentPosition(({coords:c})=>{if(id===seq.current){set('https://maps.google.com/?q='+c.latitude.toFixed(6)+','+c.longitude.toFixed(6));B(false);S('')}},fail,{enableHighAccuracy:true,timeout:12000})
 }
 const labels=[t('Name','பெயர்','नाम'),t('Phone','தொலைபேசி','फ़ोन'),t('Full address & PIN','முழு முகவரி மற்றும் பின்கோடு','पूरा पता और पिन'),t('Notes (optional)','குறிப்புகள் (விருப்பம்)','नोट्स (वैकल्पिक)')]
 return <form onChange={()=>S('')} onSubmit={e=>{e.preventDefault();const data=new FormData(e.currentTarget);S(['Xellent Power Solutions',t('Booking request','முன்பதிவு கோரிக்கை','बुकिंग अनुरोध'),product,...labels.map((l,k)=>data.get(l)?l+': '+data.get(l):''),pin].filter(Boolean).join('\n'))}}>
 <button type="button" className="float-right" aria-label="Close" onClick={()=>document.querySelector<HTMLDialogElement>('#book')?.close()}><X/></button>
 <b>{t('Booking request','முன்பதிவு','बुकिंग')}</b><h3>{product}</h3>
 <label>{labels[0]}<input name={labels[0]} required pattern=".*\S.*" autoComplete="name" maxLength={70}/></label>
 <label>{labels[1]}<input name={labels[1]} type="tel" required pattern="(?:\+91 ?)?[0-9]{10}" placeholder="9876543210" autoComplete="tel"/></label>
 <label>{labels[2]}<textarea required name={labels[2]} autoComplete="street-address" maxLength={350}/></label>
 <button type="button" className="link" disabled={busy} onClick={locate}><MapPin size={18}/>{busy?'…':t('Use current location','தற்போதைய இடத்தைச் சேர்','वर्तमान स्थान जोड़ें')}</button>
 {pin&&<div><a href={pin} target="_blank" rel="noreferrer">{t('Check map pin','வரைபடம்','मानचित्र')} ↗</a> · <button type="button" onClick={()=>{set('');S('')}}>{t('Remove','நீக்க','हटाएँ')}</button></div>}
 {error&&<div role="alert">{t('Location unavailable. Enter your address above.','முகவரியை மேலே உள்ளிடுங்கள்.','ऊपर पता भरें।')}</div>}
 <label className="block mt-3">{labels[3]}<textarea name={labels[3]} maxLength={450} placeholder={t('Vehicle year, variant, preferred time…','வாகன ஆண்டு, வகை, நேரம்…','वाहन वर्ष, वेरिएंट, समय…')}/></label>
 {msg?<><p className="whitespace-pre-line break-words">{msg}</p><a className="btn" target="_blank" rel="noreferrer" href={'https://wa.me/?text='+encodeURIComponent(msg)}>WhatsApp ↗</a></>:<button className="btn" disabled={busy}>{t('Review request','விவரங்களைச் சரிபார்','अनुरोध जाँचें')}</button>}
 <p>{t('Select the shop in WhatsApp and send. The shop confirms your booking.','WhatsApp-ல் கடையைத் தேர்வு செய்து அனுப்பவும். கடை உறுதி செய்த பிறகே பதிவு நிறைவாகும்.','WhatsApp पर दुकान चुनकर भेजें। दुकान बुकिंग की पुष्टि करेगी।')}</p><a href="tel:+919884048203">+91 98840 48203</a></form>
}
