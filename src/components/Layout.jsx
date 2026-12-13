import {useState,useEffect} from 'react'
import {Link,NavLink,useNavigate} from 'react-router-dom'
import {Heart,UserRound,Menu,Search,ShoppingBag,ChevronDown,Instagram,Facebook,ArrowUp} from 'lucide-react'
import {useShop,usePanel} from '../store/shop'
import {groups,slug,hues,ranges,priceLink,search,money,collections} from '../data/catalog'
import {brand,notices,policies} from '../config/site'
import {Photo,CTA,Newsletter} from './UI'
import toast from 'react-hot-toast'

const links={'/':'Home','/sarees':'All Sarees','/new-arrivals':'New Arrivals','/collections':'Collections','/wedding-edit':'Wedding Edit','/best-sellers':'Best Sellers','/sale':'Sale','/about':'Our Story'}
function Logo(){return <Link className="logo" to="/"><img width="48" height="48" src={brand.logo} alt=""/>{brand.name}</Link>}
function Mega({mobile}){
 return <div className={mobile?'mobileGroups':'mega'}>
 {Object.entries(groups).map(([k,values])=><div key={k}><strong>Shop by {k}</strong>{values.map(v=><Link key={v} to={'/'+k+'/'+slug(v)}>{v}</Link>)}</div>)}
 <div><strong>Shop by price</strong>{Object.keys(ranges).slice(0,4).map(v=><Link key={v} to={priceLink(v)}>{v}</Link>)}
 <div className="flex flex-wrap gap-2 mt-4 max-w-40">{Object.entries(hues).map(([name,color])=><Link className="swatch" title={name} key={name} aria-label={name} style={{background:color}} to={'/sarees?colour='+name}/>)}</div></div>
 {!mobile&&<Link to="/wedding-edit"><Photo image={5}/>The Wedding Edit →</Link>}</div>
}
export function Mobile(){return <nav className="stack">{Object.entries(links).map(([path,name])=><Link key={path} to={path}>{name}</Link>)}<Link to="/account">My Account</Link><Mega mobile/></nav>}
export function Header(){
 const [num,set]=useState(0),[menu,show]=useState(''),[up,top]=useState(false)
 const {wishes,bag}=useShop(),open=usePanel(s=>s.open)
 useEffect(()=>{const t=setInterval(()=>set(i=>(i+1)%notices.length),6000)
 const scroll=()=>top(window.scrollY>650)
 window.addEventListener('scroll',scroll);return ()=>{clearInterval(t);window.removeEventListener('scroll',scroll)}},[])
 return <><div className="announcement"><span key={num}>✧　{notices[num]}　✧</span></div>
 <header onMouseLeave={()=>show('')} onKeyDown={e=>{if(e.key==='Escape')show('')}} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))show('')}} onClick={e=>{if(e.target.closest('a'))show('')}}>
 <div className="mast wrap" onMouseEnter={()=>show('')}><div><button className="mobile" aria-label="Menu" onClick={()=>open('Menu')}><Menu/></button><button aria-label="Search" onClick={()=>open('Search')}><Search/><span className="desktop">Search</span></button></div>
 <Logo/><div><Link aria-label="Account" className="desktop" to="/account"><UserRound/></Link>
 <Link aria-label={'Wishlist '+wishes.length} to="/wishlist"><Heart/><sup>{wishes.length}</sup></Link>
 <button aria-label="Shopping bag" onClick={()=>open('Bag')}><ShoppingBag/><sup>{Object.values(bag).reduce((a,b)=>a+b,0)}</sup></button></div></div>
 <nav className="desktop mainNav">{Object.entries(links).map(([path,name])=>{
 const expand=['/sarees','/collections'].includes(path)
 return <div key={path} onMouseEnter={()=>show(expand?path:'')}><NavLink to={path}>{name}</NavLink>
 {expand&&<button aria-label={'Toggle '+name} aria-expanded={menu===path} onClick={()=>show(menu===path?'':path)}><ChevronDown size={14}/></button>}
 {menu===path&&(path==='/sarees'?<Mega/>:<div className="mega edits">{collections.slice(0,7).map(c=><Link to={c.path} key={c.path}><Photo image={c.id}/>{c.title}</Link>)}</div>)}</div>})}</nav></header>
 {up&&<button className="back" aria-label="Back to top" onClick={()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}><ArrowUp/></button>}</>
}
export function Finder(){
 const [q,set]=useState(''),{queries,remember}=useShop(),go=useNavigate()
 function submit(e){e.preventDefault();if(q.trim()){remember('queries',q.trim());go('/search?q='+encodeURIComponent(q.trim()))}}
 return <form onSubmit={submit} className="stack"><div className="line"><input aria-label="Search sarees" autoFocus placeholder="Search by weave, colour or occasion" value={q} required onChange={e=>set(e.target.value)}/><button aria-label="Search"><Search/></button></div>
 {q.trim()?<>{search(q).slice(0,5).map(p=><Link className="mini" key={p.id} to={'/product/'+p.slug}><Photo image={p.id}/>{p.name} · {money(p.price)}</Link>)}<CTA>View All Results ({search(q).length})</CTA></>:Object.entries({'Trending searches':['Silk','Kanjivaram','Wedding','Cotton'],Recent:queries}).map(([label,values])=>values.length?<div key={label}><h3>{label}</h3>{values.map(v=><button type="button" key={v} className="chip" onClick={()=>set(v)}>{v}</button>)}</div>:null)}</form>
}
export function Footer(){
 const lists={Shop:Object.entries(links).slice(1,7),Support:[['/contact','Contact & Visit Store'],['/faq','FAQ'],['/track-order','Track Order'],['/account','Account']],About:[['/about','Our Story'],['/craftsmanship','Our Craftsmanship'],...Object.entries(policies).map(([k,v])=>['/'+k,v[0]])]}
 return <footer><div className="wrap"><div className="foot"><div><Logo/><p>{brand.tagline}</p><p>Indian handlooms for celebrations and everyday rituals.</p><div className="flex gap-4">{[Instagram,Facebook].map((Icon,i)=>{const [name,url]=Object.entries(brand.social)[i];return url?<a key={name} href={url} aria-label={name}><Icon/></a>:<button key={name} aria-label={name} onClick={()=>toast(name+' profile pending')}><Icon/></button>})}</div></div>
 {Object.entries(lists).map(([title,list])=><div key={title}><strong>{title}</strong>{list.map(([url,label])=><Link key={url} to={url}>{label}</Link>)}</div>)}
 <div><strong>Stay in touch</strong><Newsletter/><p>{brand.phone} · {brand.email}</p><p>{brand.address}</p></div></div>
 <div className="row flex-wrap border-t border-white/20 py-5"><small>© {new Date().getFullYear()} {brand.name} · Demonstration store</small><small>UPI　 VISA　 Mastercard　 COD</small></div></div></footer>
}
