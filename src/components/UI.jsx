import {useEffect,useRef,useState} from 'react'
import {Link} from 'react-router-dom'
import {ArrowRight,X,Heart,Minus,Plus} from 'lucide-react'
import {motion} from 'framer-motion'
import {brand,portraits} from '../config/site'
import {money} from '../data/catalog'
import {usePanel,useShop} from '../store/shop'
import toast from 'react-hot-toast'

export function Photo({image,alt='',className='',eager=false}){
 const [failed,fail]=useState(false)
 const pic=typeof image==='number'?portraits[image]:image
 const cell=pic?.cell
 return <span className={'photo '+className+(pic?.detail?' detail':'')}>
 <span className="absolute inset-0">
 <img alt={alt} loading={eager?'eager':'lazy'} onError={()=>fail(true)} src={failed?brand.logo:pic?.src||pic}
 style={failed?{objectFit:'contain',padding:'25%'}:cell!=null?{width:'306%',height:'204%',left:-(cell%3)*102-1+'%',top:-Math.floor(cell/3)*102-1+'%',objectFit:'fill'}:{}}/>
 </span></span>
}
export function CTA({to,children,...props}){
 const Tag=to?Link:'button'
 return <Tag className="btn" {...(to?{to}:{})} {...props}>{children}<ArrowRight size={18}/></Tag>
}
export function Block({title,children,className=''}){return <motion.section className={'blockWrap '+className} initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'80px'}} transition={{duration:.5}}>{title&&<h2 className="heading">{title}</h2>}{children}</motion.section>}
export function Crumb({children}){return <div className="crumb"><Link to="/">Home</Link>　/　{children}</div>}
export function Page({title,children}){return <section className="wrap page"><Crumb>{title}</Crumb><h1>{title}</h1>{children}</section>}
export function Empty({title='Page not found'}){return <div className="empty"><h2>{title}</h2><CTA to="/sarees">Explore Sarees</CTA></div>}
export function Dialog({title,children,mode='' ,dismiss}){
 const ref=useRef(null),close=usePanel(s=>s.close)
 useEffect(()=>{
  const el=ref.current, trigger=document.activeElement
  el.showModal()
  el.querySelector('input[type="search"],input[aria-label="Search sarees"]')?.focus()
  return ()=>{el.close();trigger?.focus({preventScroll:true})}
 },[])
 return <dialog ref={ref} aria-label={title} className={mode} onCancel={e=>{e.preventDefault();(dismiss||close)()}} onClick={e=>{if(e.target===ref.current)(dismiss||close)()}}>
 <div className="inside"><div className="row dialogTop"><h3>{title}</h3><button aria-label="Close" onClick={dismiss||close}><X/></button></div>{children}</div></dialog>
}
export function Price({p}){return <div className="price">{money(p.price)} {p.discount>0&&<><del>{money(p.originalPrice)}</del> <small>{p.discount}% off</small></>}</div>}
export function Wish({id}){
 const {wishes,wish}=useShop(),on=wishes.includes(id)
 return <button className="heart" aria-label={on?'Remove from wishlist':'Add to wishlist'} aria-pressed={on} onClick={()=>{wish(id);toast(on?'Removed from wishlist':'Saved to wishlist')}}><Heart key={String(on)} size={20} fill={on?'currentColor':'none'}/></button>
}
export function Qty({n,max,on}){return <div className="qty"><button aria-label="Decrease quantity" disabled={n<=1} onClick={()=>on(n-1)}><Minus size={15}/></button>{n}<button aria-label="Increase quantity" disabled={n>=max} onClick={()=>on(n+1)}><Plus size={15}/></button></div>}
export function Accordion({rows}){return rows.map(([title,body])=><details key={title}><summary>{title}</summary><p>{body}</p></details>)}
export function Newsletter(){return <form className="line" onSubmit={e=>{e.preventDefault();toast.success('Demo subscription complete');e.target.reset()}}><input aria-label="Newsletter email" placeholder="Your email address" type="email" required pattern=".+@.+[.].+"/><button aria-label="Subscribe"><ArrowRight/></button></form>}
export const enquire=()=>toast('Demo WhatsApp enquiry prepared. No message sent.')
