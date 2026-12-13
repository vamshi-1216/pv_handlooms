import {useEffect,useState} from 'react'
import {Link,useLocation,useSearchParams,useParams} from 'react-router-dom'
import {Grid2X2,Grid3X3,SlidersHorizontal,ZoomIn} from 'lucide-react'
import {Swiper,SwiperSlide} from 'swiper/react'
import {Navigation,A11y} from 'swiper/modules'
import {products,slug,collections,groups,hues,ranges,search} from '../data/catalog'
import {banners} from '../config/site'
import {useShop} from '../store/shop'
import {Photo,Dialog,Page,Empty,Crumb,Accordion,enquire} from '../components/UI'
import {Grid,Rail,Purchase} from '../components/Products'
import {Price} from '../components/UI'
import {Tiles} from './Home'

const filters={...groups,colour:Object.keys(hues),price:Object.keys(ranges),availability:['In stock','Sold out'],discount:['10% or more','20% or more']}
const match={
 price:(p,v)=>ranges[v]?.(p),availability:(p,v)=>!!p.stock===(v==='In stock'),discount:(p,v)=>p.discount>=parseInt(v)}
const sorts={'Recommended':()=>0,'Newest First':(a,b)=>b.isNew-a.isNew||b.id-a.id,'Price Low to High':(a,b)=>a.price-b.price,'Price High to Low':(a,b)=>b.price-a.price,'Best Selling':(a,b)=>b.isBestSeller-a.isBestSeller||b.reviewCount-a.reviewCount}
export function Collections(){return <Page title="Collections"><Tiles items={collections.slice(0,7)}/></Page>}
export function Wishlist(){
 const ids=useShop(s=>s.wishes)
 return <Page title="My Wishlist">{ids.length?<Grid move items={ids.map(i=>products[i])}/>:<Empty title="Your wishlist is empty"/>}</Page>
}
export function Listing(){
 const {pathname}=useLocation(),[,type,value]=pathname.split('/')
 const [params,set]=useSearchParams(),q=params.get('q')||''
 const [drawer,show]=useState(false),[cols,layout]=useState(3),[limit,more]=useState(12)
 const collection=collections.find(c=>c.path===pathname)
 const group=groups[type]?.find(v=>slug(v)===value)
 const base={
 'new-arrivals':['New Arrivals',p=>p.isNew,2],'best-sellers':['Best Sellers',p=>p.isBestSeller,0],
 'wedding-edit':['The Wedding Edit',p=>['Wedding','Bridal'].includes(p.occasion),1],
 sale:['Sale',p=>p.discount>0,1],sarees:['All Sarees',()=>true,0],search:['Results for “'+q+'”',()=>true,2]}
 const config=collection?[collection.title,collection.match,collection.id%3]:group?[group+' Sarees',p=>p[type]===group,groups[type].indexOf(group)%3]:base[type]
 if(!config)return <Empty/>
 const [title,test,banner]=config
 const active=Object.keys(filters).filter(k=>params.has(k))
 const sort=params.get('sort')||'Recommended'
 const items=search(type==='search'?q:'').filter(test).filter(p=>active.every(k=>params.getAll(k).some(v=>match[k]?match[k](p,v):p[k]===v))).sort(sorts[sort]||sorts.Recommended)
 function update(k,v){
 const next=new URLSearchParams(params)
 if(!k)active.forEach(key=>next.delete(key))
 else if(k==='sort')next.set(k,v)
 else if(next.getAll(k).includes(v))next.delete(k,v)
 else next.append(k,v)
 more(12);set(next)
 }
 const options=<><button className="under" onClick={()=>update()}>Clear filters</button>{Object.entries(filters).map(([k,values])=><details key={k} open={active.includes(k)||k==='fabric'}><summary className="capitalize">{k}</summary>{values.map(v=><label className="flex gap-3 items-center my-3" key={v}><input type="checkbox" checked={params.getAll(k).includes(v)} onChange={()=>update(k,v)}/>{k==='colour'&&<span className="swatch" style={{background:hues[v]}}/>}{v}</label>)}</details>)}</>
 return <><div className="wrap"><Crumb>{title}</Crumb></div><div className="banner"><Photo image={banners[banner]}/><h1>{title}</h1></div>
 <section className="wrap page"><div className="row toolbar"><span>{items.length} sarees</span><button className="mobile" onClick={()=>show(true)}><SlidersHorizontal size={17}/> Filters</button>
 <div className="flex items-center gap-3">{[Grid2X2,Grid3X3].map((Icon,i)=><button key={i} className="desktop" aria-label={i+2+' columns'} aria-pressed={cols===i+2} onClick={()=>layout(i+2)}><Icon/></button>)}
 <select aria-label="Sort products" value={sort} onChange={e=>update('sort',e.target.value)}>{Object.keys(sorts).map(s=><option key={s}>{s}</option>)}</select></div></div>
 <div className="listing"><aside className="desktop">{options}</aside>
 <div>{active.map(k=>params.getAll(k).map(v=><button key={k+v} className="chip" onClick={()=>update(k,v)}>{v} ×</button>))}
 {items.length?<Grid items={items.slice(0,limit)} cols={cols}/>:<Empty title="No sarees match this selection"/>}
 {limit<items.length&&<div className="center"><button className="btn" onClick={()=>more(limit+12)}>Load More</button></div>}</div></div></section>
 {drawer&&<Dialog title="Filters" mode="drawer" dismiss={()=>show(false)}>{options}<button className="btn" onClick={()=>show(false)}>Show {items.length} sarees</button></Dialog>}</>
}
function Gallery({p,full=false}){
 const [swiper,set]=useState(),[index,select]=useState(0),[zoom,view]=useState(false)
 return <div className="productGallery"><Swiper modules={[Navigation,A11y]} navigation onSwiper={set} onSlideChange={s=>select(s.activeIndex)} initialSlide={full?full-1:0}>
 {p.images.map((pic,i)=><SwiperSlide key={i}>{full?<Photo image={pic} alt={p.name}/>:<button className="zoom" onClick={()=>view(true)} aria-label="Enlarge image"><Photo eager image={pic} alt={p.name}/><ZoomIn/></button>}</SwiperSlide>)}</Swiper>
 <div className="flex gap-2 my-3">{p.images.map((pic,i)=><button key={i} aria-label={'View photo '+(i+1)} aria-pressed={index===i} onClick={()=>swiper?.slideTo(i)}><Photo image={pic}/></button>)}</div>
 {zoom&&<Dialog title={p.name} mode="lightbox" dismiss={()=>view(false)}><Gallery p={p} full={index+1}/></Dialog>}</div>
}
export function Product(){
 const {slug:id}=useParams(),p=products.find(v=>v.slug===id)
 const {recent,remember}=useShop(),[pin,msg]=useState('')
 useEffect(()=>{if(p)remember('recent',p.id)},[p,remember])
 if(!p)return <Empty/>
 const similar=products.filter(v=>v.id!==p.id&&v.weave===p.weave)
 return <><section className="wrap page"><Crumb><Link to="/sarees">Sarees</Link>　/　{p.name}</Crumb>
 <div className="split product"><Gallery p={p}/><div><small>{p.collection}</small><h1>{p.name}</h1><p>★ {p.rating} ({p.reviewCount} sample ratings)　·　{p.SKU}</p><Price p={p}/>Inclusive of all taxes
 <p>Explore {p.weave} colours</p><div className="flex gap-3">{[p,...similar].map(v=><Link className="swatch" title={v.name} aria-label={v.name} style={{background:hues[v.colour]}} key={v.id} to={'/product/'+v.slug}/>)}</div>
 <Purchase p={p}/><button className="under my-4" onClick={enquire}>WhatsApp Enquiry</button>
 <form className="line" onSubmit={e=>{e.preventDefault();msg('Estimated delivery in 5–7 days (demo)')}}><input aria-label="PIN code" placeholder="Delivery PIN code" required inputMode="numeric" pattern="[1-9][0-9]{5}" onChange={()=>msg('')}/><button>Check</button></form>{pin}
 <Accordion rows={ [['Product Description',p.description],['Fabric and Weave',p.fabric+' · '+p.weave+' · '+p.zariType],['Saree Specifications',p.sareeLength+' × '+p.sareeWidth],['Blouse Piece',p.blousePiece],['Care Instructions',p.careInstructions],['Shipping and Returns',<>See our provisional <Link className="under" to="/shipping-policy">shipping</Link> and <Link className="under" to="/return-policy">return</Link> policies.</>]] }/></div></div></section>
 <Rail title="You May Also Like" items={similar}/><Rail title="Recently Viewed" items={recent.filter(i=>i!==p.id).map(i=>products[i])}/>
 <section className="subscribe"><h2>Sample customer reviews</h2><p>“The border sits beautifully over the shoulder.” — Riya</p><p>“The colour feels even richer in daylight.” — Kavya</p></section></>
}
