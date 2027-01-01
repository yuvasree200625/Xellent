import {useEffect,useState} from 'react'
import {ArrowUpRight,Star} from 'lucide-react'
const place='ChIJo0hJEXVfUjoR6CF6njWQFP8'
const maps='https://maps.app.goo.gl/cUBFdE2KCiJohu3q6'
type Result={rating:number,userRatingCount:number,reviews:{authorAttribution:{displayName:string,uri?:string},rating:number,originalText?:{text:string},googleMapsUri?:string}[]}
export function useReviews(home:boolean){
 const [data,set]=useState<Result>()
 useEffect(()=>{
 if(!home||process.env.NEXT_PUBLIC_REVIEWS!=='yes')return
 const controller=new AbortController()
 async function refresh(){
 if(document.hidden)return
 try{
 const r=await fetch('/api/reviews',{cache:'no-store',signal:controller.signal})
 if(!r.ok)throw Error()
 set(await r.json())
 }catch{if(!controller.signal.aborted)set(undefined)}
 }
 refresh()
 const timer=setInterval(refresh,900000)
 return ()=>{clearInterval(timer);controller.abort()}
 },[home])
 return data
}
export function Reviews({data,tr:t,small=false}:{data?:Result,tr:(a:string,b:string,c:string)=>string,small?:boolean}){
 const link=<a className={small?'rating':'link'} href={maps} target="_blank" rel="noreferrer"><Star fill="#ffbb21" stroke="none" size={20}/>{data&&<strong>{data.rating.toFixed(1)} / 5 · {data.userRatingCount}</strong>}{t('Google Maps reviews','Google Maps மதிப்புரைகள்','Google Maps समीक्षाएँ')} <ArrowUpRight size={17}/></a>
 if(small)return link
 return <section className="wrap pb-12" id="reviews"><article className="reviews"><b>Pallavaram · Chennai</b><h2>{t('Customer reviews','வாடிக்கையாளர் கருத்துகள்','ग्राहक समीक्षाएँ')}</h2>
 <div className="flex flex-wrap items-center gap-5 mt-5">{link}<a className="btn" target="_blank" rel="noreferrer" href={'https://search.google.com/local/writereview?placeid='+place}>{t('Write a review','மதிப்புரை எழுதுங்கள்','समीक्षा लिखें')} <ArrowUpRight size={18}/></a></div>
 {data&&<><p>{t('Selected by relevance','பொருத்தம் அடிப்படையில்','प्रासंगिकता के अनुसार')} · Google Maps</p><div className="grid md:grid-cols-2 gap-5">{data.reviews.map((r,i)=><article key={i}><a href={r.authorAttribution.uri||maps} target="_blank" rel="noreferrer"><strong>{r.authorAttribution.displayName}</strong></a> · ★ {r.rating}/5<p className="break-words">{r.originalText?.text}</p><a className="link" href={r.googleMapsUri||maps} rel="noreferrer" target="_blank">Google Maps ↗</a></article>)}</div></>}
 </article></section>
}
