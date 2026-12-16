import {useEffect} from 'react'
import {Routes,Route,useLocation,useNavigationType} from 'react-router-dom'
import {motion} from 'framer-motion'
import {Toaster} from 'react-hot-toast'
import {Header,Footer,Mobile,Finder} from './components/Layout'
import {Dialog,Empty,Page} from './components/UI'
import {Quick} from './components/Products'
import {usePanel} from './store/shop'
import Home from './pages/Home'
import {Listing,Collections,Product,Wishlist} from './pages/Shop'
import {Auth,Account} from './pages/Account'
import {Bag,Checkout,Order} from './pages/Orders'
import Info from './pages/Info'
import {policies} from './config/site'

const positions=new Map()
const routes={
 '':<Home/>,collections:<Collections/>,'product/:slug':<Product/>,wishlist:<Wishlist/>,cart:<Page title="Shopping Bag"><Bag/></Page>,
 checkout:<Checkout/>,'order-confirmation/:id':<Order success/>,'track-order':<Order track/>,'account/orders/:id':<Order/>}
function register(paths,element){paths.forEach(path=>{routes[path]=element})}
register(['sarees','new-arrivals','best-sellers','wedding-edit','sale','collections/:slug','fabric/:slug','weave/:slug','occasion/:slug','search'],<Listing/>)
register(['login','register','verify-otp'],<Auth/>)
register(['account','account/addresses','account/profile','account/orders'],<Account/>)
register(['about','craftsmanship','contact','faq',...Object.keys(policies)],<Info/>)
export default function App(){
 const {pathname,key}=useLocation(),type=useNavigationType(),{panel,close}=usePanel()
 useEffect(()=>{close()},[key,close])
 useEffect(()=>{
 document.title=(document.querySelector('main h1')?.innerText.replaceAll('\n',' ')||'Indian Sarees')+' | Bhargava Handlooms'
 history.scrollRestoration='manual'
 const frame=requestAnimationFrame(()=>window.scrollTo(0,type==='POP'?positions.get(key)||0:0))
 const record=()=>positions.set(key,window.scrollY)
 window.addEventListener('scroll',record)
 return ()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',record)}
 },[pathname])
 const quick=typeof panel==='object'&&panel
 return <><Header/><motion.main key={pathname} initial={{opacity:.6}} animate={{opacity:1}} transition={{duration:.3}}>
 <Routes>{Object.entries(routes).map(([path,element])=><Route key={path} path={'/'+path} element={element}/>)}<Route path="*" element={<Empty title="404 · Page not found"/>}/></Routes></motion.main>
 <Footer/>{panel&&<Dialog key={quick?'quick':panel} title={quick?'Quick View':panel==='Bag'?'Shopping Bag':panel} mode={quick?'quickBox':panel==='Menu'?'drawer left':'drawer'}>
 {quick?<Quick p={panel}/>:panel==='Bag'?<Bag drawer/>:panel==='Menu'?<Mobile/>:<Finder/>}
 <Toaster position="bottom-center"/></Dialog>}
 {!panel&&<Toaster position="bottom-center"/>}</>
}
