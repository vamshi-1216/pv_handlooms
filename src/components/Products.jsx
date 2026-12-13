import {Link,useNavigate} from 'react-router-dom'
import {useState} from 'react'
import {Swiper,SwiperSlide} from 'swiper/react'
import {Navigation,A11y} from 'swiper/modules'
import {Photo,CTA,Wish,Price,Qty,Block} from './UI'
import {usePanel,useShop} from '../store/shop'
import {motion} from 'framer-motion'

export function Card({p,move=false}){
 const {add,wish}=useShop(),open=usePanel(s=>s.open)
 const path='/product/'+p.slug
 return <article className="card">
 <div className="relative overflow-hidden"><Link to={path}><Photo image={p.images[0]} alt={p.name}/><Photo className="hoverPic" image={p.images[1]}/></Link>
 <Wish id={p.id}/>{(!p.stock||p.isNew||p.isBestSeller||p.discount>0)&&<span className="badge">{!p.stock?'Sold out':p.isNew?'New':p.isBestSeller?'Best seller':'Sale'}</span>}
 <button className="quick" onClick={()=>open(p)}>Quick View</button></div>
 <Link to={path}><h4>{p.name}</h4><p>{p.fabric}</p><Price p={p}/></Link>
 {move&&<button className="under" disabled={!p.stock} onClick={()=>{if(add(p.id)){wish(p.id);open('Bag')}}}>Move to Bag</button>}</article>
}
export function Grid({items,move,cols=4}){return <div className="cards" style={{'--cols':cols}}>{items.map(p=><Card key={p.id} p={p} move={move}/>)}</div>}
export function Rail({items,title,to}){
 if(!items.length)return null
 return <Block title={title}><Swiper modules={[Navigation,A11y]} navigation slidesPerView={2} spaceBetween={12} breakpoints={{700:{slidesPerView:3,spaceBetween:20},1050:{slidesPerView:4,spaceBetween:24}}}>{items.map(p=><SwiperSlide key={p.id}><Card p={p}/></SwiperSlide>)}</Swiper>{to&&<div className="center"><CTA to={to}>View All {title}</CTA></div>}</Block>
}
export function Purchase({p,quick=false}){
 const [n,set]=useState(1),{add}=useShop(),{open,close}=usePanel(),go=useNavigate()
 function buy(now){if(add(p.id,n)){if(now){close();go('/checkout')}else open('Bag')}}
 return <><div className="flex gap-4 items-center my-5"><Qty n={n} max={p.stock} on={set}/><Wish id={p.id}/><span>{p.stock?'In stock':'Sold out'}</span></div>
 <div className={quick?'':'purchase'}><CTA disabled={!p.stock} onClick={()=>buy(false)}>Add to Bag</CTA>{!quick&&<button className="btn outlineBtn" disabled={!p.stock} onClick={()=>buy(true)}>Buy Now</button>}</div></>
}
export function Quick({p}){return <motion.div className="split" initial={{opacity:0}} animate={{opacity:1}}><Photo image={p.id} alt={p.name}/><div><p>{p.fabric}</p><h2>{p.name}</h2><Price p={p}/><Purchase quick p={p}/><Link className="under block mt-5" to={'/product/'+p.slug}>View Full Details</Link></div></motion.div>}
