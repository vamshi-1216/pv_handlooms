import {useState} from 'react'
import {Link,useNavigate,useParams,useSearchParams} from 'react-router-dom'
import {motion} from 'framer-motion'
import {CircleCheck} from 'lucide-react'
import toast from 'react-hot-toast'
import {useShop,totals,usePanel} from '../store/shop'
import {money} from '../data/catalog'
import {Page,Empty,Photo,Qty,CTA} from '../components/UI'
import {Fields,addressFields,Address} from '../components/Forms'

function Lines({order,edit}){
 const {change,wishes,wish}=useShop()
 return order.items.map(p=><div className="mini item" key={p.id}><Link to={'/product/'+p.slug}><Photo image={p.id} alt={p.name}/></Link><div>
 <Link to={'/product/'+p.slug}>{p.name}</Link><p>{p.fabric} · {money(p.price)} × {p.qty}</p>
 {edit&&<><Qty n={p.qty} max={p.stock} on={n=>change(p.id,n)}/><div className="flex flex-wrap gap-4 mt-2"><button className="under" onClick={()=>change(p.id,0)}>Remove</button><button className="under" onClick={()=>{if(!wishes.includes(p.id))wish(p.id);change(p.id,0);toast.success('Saved to wishlist')}}>Move to wishlist</button></div></>}</div></div>)
}
function Bill({order:o}){
 return <div className="bill">{Object.entries({Subtotal:o.subtotal,Discount:-o.discount,Shipping:o.shipping,Total:o.total}).map(([k,v])=><div className="row" key={k}><span>{k}</span>{v<0?'−':''}{money(Math.abs(v))}</div>)}</div>
}
export function Bag({drawer=false}){
 const shop=useShop(),order=totals(shop),close=usePanel(s=>s.close)
 if(!order.items.length)return <Empty title="Your bag is empty"/>
 return <div className={drawer?'stack':'split'}><div><Lines order={order} edit/></div>
 <div className="stack panel"><h3>Order summary</h3>
 {shop.coupon?<button className="under" onClick={()=>shop.save({coupon:false})}>Remove BH10 ×</button>:<form className="line" onSubmit={e=>{e.preventDefault();if(e.target.code.value.trim().toUpperCase()==='BH10'){shop.save({coupon:true});toast.success('10% discount applied')}else toast.error('Invalid code. Try BH10')}}><input name="code" aria-label="Coupon" required placeholder="Coupon code · Try BH10"/><button>Apply</button></form>}
 <Bill order={order}/><CTA to="/checkout" onClick={close}>Checkout</CTA>
 {drawer&&<Link className="under" to="/cart">View Bag</Link>}<Link className="under" to="/sarees">Continue Shopping</Link></div></div>
}
export function Checkout(){
 const shop=useShop(),order=totals(shop),go=useNavigate()
 const [step,set]=useState(0),[address,save]=useState(shop.addresses[0]||shop.profile),[payment,pay]=useState('UPI')
 const stages=['Shipping Address','Payment','Order Review','Confirmation']
 function next(i){set(i);window.scrollTo(0,0)}
 function place(){
 const id='BH'+Date.now().toString(36).toUpperCase(),date=Date.now()
 shop.save({orders:[{...order,address,payment,id,date},...shop.orders],bag:{},coupon:false})
 go('/order-confirmation/'+id,{replace:true})
 }
 if(!order.items.length)return <Empty title="Your bag is empty"/>
 return <Page title="Checkout"><ol className="steps">{stages.map((v,i)=><li key={v} aria-current={step===i?'step':undefined}>{i+1}. {v}</li>)}</ol>
 <div className="split"><div className="stack"><h2>{stages[step]}</h2><p>Simulation only. Use fictional details.</p>
 {step===0?<>{shop.addresses.map((a,i)=><button key={i} className="chip" onClick={()=>save(a)}>Use {a['Address type']} · {a.City}</button>)}<Fields key={JSON.stringify(address)} fields={addressFields} initial={address} submit={a=>{save(a);next(1)}} label="Continue to payment"/></>:step===1?<>{['UPI','Debit/Credit Card','Cash on Delivery','Net Banking'].map(v=><label key={v} className="panel"><input type="radio" name="pay" checked={payment===v} onChange={()=>pay(v)}/>　{v}</label>)}<button className="btn" onClick={()=>next(2)}>Review Order</button></>:<><Address data={address}/><p>Payment · {payment}</p><button className="btn" onClick={place}>Place Demo Order</button></>}
 {step>0&&<button className="under" onClick={()=>next(step-1)}>Back</button>}</div>
 <div className="panel"><Lines order={order}/><Bill order={order}/></div></div></Page>
}
const date=n=>new Date(n).toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})
export function Order({track,success}){
 const {id}=useParams(),[params,set]=useSearchParams(),orders=useShop(s=>s.orders)
 const key=id||params.get('id'),o=orders.find(v=>v.id===key)
 const status=o?Math.min(5,1+Math.floor((Date.now()-o.date)/86400000)):0
 return <Page title={track?'Track Order':success?'Order Confirmed':'Order Details'}>
 {track&&<form className="line mb-8" onSubmit={e=>{e.preventDefault();set({id:e.target.refId.value.trim().toUpperCase()})}}><input required aria-label="Order ID" name="refId" placeholder="Demo order ID" defaultValue={key||''}/><button>Track</button></form>}
 {!o?key?<Empty title="Order unavailable on this device"/>:<Link className="under" to="/account/orders">Find your order ID</Link>:
 <div className="split"><div className="stack">{success&&<motion.div initial={{scale:.6}} animate={{scale:1}}><CircleCheck size={60}/></motion.div>}
 <h3>{o.id}</h3><p>Demo order · {date(o.date)} · {o.payment}</p><Address data={o.address}/><p>Estimated delivery by {date(o.date+5*86400000)}</p>
 {track?<ol className="timeline">{['Order Placed','Order Confirmed','Packed','Shipped','Out for Delivery','Delivered'].map((v,i)=><li className={i<=status?'done':''} key={v}>{v}{i===status?' · Current':''}</li>)}</ol>:<CTA to={'/track-order?id='+o.id}>Track Order</CTA>}
 <Link className="under" to="/sarees">Continue Shopping</Link></div><div className="panel"><Lines order={o}/><Bill order={o}/></div></div>}</Page>
}
