import {Link} from 'react-router-dom'
import {Swiper,SwiperSlide} from 'swiper/react'
import {Navigation,Pagination,Autoplay,EffectFade,A11y} from 'swiper/modules'
import 'swiper/css/effect-fade'
import {Flower2,ShieldCheck,Truck,Headphones} from 'lucide-react'
import {Photo,CTA,Block,Newsletter} from '../components/UI'
import {Rail,Grid} from '../components/Products'
import {products,weave,slug,collections,priceLink} from '../data/catalog'
import {banners,loom,promises} from '../config/site'

const slides=[
 ['The Heritage Collection','Elegance in','Every Thread','Discover the timeless beauty of Indian handlooms.','Explore Collection','/collections'],
 ['The Wedding Edit','Woven for','Your Forever','Celebrate your special moments with exquisite bridal silk sarees.','Shop Wedding Edit','/wedding-edit'],
 ['New Arrivals','Tradition,','Reimagined','Heritage craftsmanship for the modern Indian woman.','Discover New Arrivals','/new-arrivals']]
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const carousel={modules:[Navigation,Pagination,Autoplay,EffectFade,A11y],navigation:true,pagination:{clickable:true},loop:true,speed:reduced?0:850,autoplay:reduced?false:{delay:7500,pauseOnMouseEnter:true}}
export function Tiles({items,kind=''}){return <div className={'tiles '+kind}>{items.map(({title,id,path,desc})=><Link key={title} to={path}><div className="overflow-hidden"><Photo image={id} alt={title}/></div><h3>{title}</h3>{desc&&<p>{desc}</p>}</Link>)}</div>}
export function Heritage(){return <section className="story"><Photo image={loom} alt="Hands guiding silk threads on a wooden handloom"/><div><small>Our Heritage</small><h2>Stories Woven into Every Saree</h2><p>Look closely at the meeting of a border and its body. In those few threads live the choices of a weaver, the character of a region and the beginnings of a story you make your own.</p><CTA to="/about">Discover Our Story</CTA></div></section>}
export default function Home(){
 return <><Swiper {...carousel} effect="fade" fadeEffect={{crossFade:true}} className="hero">{slides.map(([label,a,b,copy,cta,path],i)=><SwiperSlide key={label}>
 <Photo eager image={banners[i]} alt={['Maroon temple silk in a sunlit sandstone courtyard','Bride in red brocade','Teal silk on a garden veranda'][i]}/>
 <div className="campaign"><small>{label}</small><h1>{a}<br/><em>{b}</em></h1><p>{copy}</p><CTA to={path}>{cta}</CTA></div></SwiperSlide>)}</Swiper>
 <div className="assurances">{[Flower2,ShieldCheck,Truck,Headphones].map((Icon,i)=><div key={i}><Icon/>{promises[i]}</div>)}</div>
 <Block title="Discover Our Weaves"><Tiles kind="six" items={weave.map((w,i)=>({title:i===5?'Cotton Handlooms':w,id:[2,9,13,21,25,32][i],path:i===5?'/fabric/cotton':'/weave/'+slug(w)}))}/></Block>
 <Rail title="New Arrivals" items={products.filter(p=>p.isNew)} to="/new-arrivals"/>
 <section className="story bridal"><Photo image={banners[1]} alt="Red and gold bridal silk"/><div><small>The Wedding Edit</small><h2>Woven for<br/><em>Your Forever</em></h2><CTA to="/collections/the-bridal-edit">Explore Bridal Collection</CTA></div></section>
 <Block title="Shop by Occasion"><Tiles kind="occasion" items={['Wedding Elegance','Festive Celebrations','Everyday Grace','Contemporary Classics'].map((title,i)=>({title,id:[5,20,35,27][i],path:['/wedding-edit','/occasion/festive','/occasion/everyday-wear',collections[6].path][i]}))}/></Block>
 <Block title="Best Sellers"><Grid items={products.filter(p=>p.isBestSeller)}/></Block>
 <Block title="Shop by Price"><div className="ranges">{['Under ₹2,000','Under ₹5,000','Under ₹10,000','Luxury Weaves'].map((v,i)=><Link key={v} to={priceLink(i===3?'Above ₹10,000':v)}>✧<h3>{v}</h3></Link>)}</div></Block>
 <Heritage/><Block title="Exclusive Collections"><Tiles kind="exclusive" items={collections.slice(7)}/></Block>
 <Swiper {...carousel} className="quotes">{['The gold in the border caught the evening light beautifully.','I wore the cotton weave all day and loved how softly it fell.','A wedding silk I want to wear on every anniversary.'].map((v,i)=><SwiperSlide key={v}><small>Sample testimonials</small><h3>“{v}”</h3>{['Ananya','Divya','Ishita'][i]}</SwiperSlide>)}</Swiper>
 <Block title="The Bhargava Handlooms Edit"><div className="gallery">{[17,6,33,11,22,15].map(id=><Link key={id} to={'/product/'+products[id].slug}><Photo image={id} alt={products[id].name}/></Link>)}</div></Block>
 <section className="subscribe"><h2>Be Part of Our Story</h2><p>New weaves, collection previews and stories from the loom.</p><Newsletter/></section></>
}
