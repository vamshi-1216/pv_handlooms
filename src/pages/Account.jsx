import {useState} from 'react'
import {Link,NavLink,useLocation,useNavigate} from 'react-router-dom'
import toast from 'react-hot-toast'
import {Page,Empty,CTA,Photo} from '../components/UI'
import {Fields,profileFields,addressFields,Address} from '../components/Forms'
import {useShop} from '../store/shop'
import {money} from '../data/catalog'

export function Auth(){
 const {pathname}=useLocation(),go=useNavigate(),save=useShop(s=>s.save)
 const register=pathname==='/register',otp=pathname==='/verify-otp'
 const [method,choose]=useState('Mobile'),[error,set]=useState('')
 function verify(e){
 e.preventDefault()
 if(e.target.otp.value!=='123456')return set('Incorrect code. Please enter 123456.')
 save({signed:true});go('/account',{replace:true})
 }
 return <Page title={otp?'Verify OTP':register?'Create an Account':'Welcome Back'}><div className="split auth"><Photo image={16}/><div className="stack">
 <p>Demo only. Use fictional details. No messages will be sent.</p>
 {otp?<form className="stack" onSubmit={verify}><label>Enter demo code 123456<input name="otp" required inputMode="numeric" pattern="[0-9]{6}" maxLength={6}/></label><p role="alert">{error}</p><button className="btn">Verify & Sign In</button></form>:<>
 <div>{['Mobile','Email'].map(m=><button key={m} aria-pressed={method===m} className="chip" onClick={()=>choose(m)}>{m}</button>)}</div>
 <Fields key={method} fields={register?['Full name',method]:[method]} submit={()=>go('/verify-otp')} label="Request Demo OTP"/></>}
 <Link className="under" to={register||otp?'/login':'/register'}>{register||otp?'Back to Login':'Create an Account'}</Link></div></div></Page>
}
function Addresses(){
 const {addresses,save}=useShop(),[edit,set]=useState(null)
 return <div className="stack">{addresses.map((a,i)=><div className="panel" key={i}><Address data={a}/><button className="under mr-5" onClick={()=>set(i)}>Edit</button><button className="under" onClick={()=>{save({addresses:addresses.filter((_,j)=>i!==j)});set(null)}}>Delete</button></div>)}
 {edit===null?<button className="btn" onClick={()=>set(addresses.length)}>Add Address</button>:<><Fields key={edit} fields={addressFields} initial={addresses[edit]} label="Save Address" submit={a=>{const list=[...addresses];list[edit]=a;save({addresses:list});set(null)}}/><button onClick={()=>set(null)}>Cancel</button></>}</div>
}
export function Account(){
 const {pathname}=useLocation(),{profile,save,orders,signed,addresses,wishes}=useShop()
 const nav={'/account':'My Account','/account/profile':'Edit Profile','/account/addresses':'Saved Addresses','/account/orders':'My Orders'}
 return <Page title={nav[pathname]}><div className="listing"><nav className="stack">{Object.entries(nav).map(([k,v])=><NavLink end key={k} to={k}>{v}</NavLink>)}{signed?<button onClick={()=>save({signed:false})}>Sign Out</button>:<Link to="/login">Login</Link>}</nav>
 <div className="stack"><p>Shared demo profile · Use fictional information only.</p>
 {pathname==='/account'?<><h2>Welcome, {signed?profile['Full name']||'Member':'Guest'}</h2><Link to="/wishlist">{wishes.length} saved sarees</Link><Link to="/account/orders">{orders.length} orders</Link><Link to="/account/addresses">{addresses.length} addresses</Link>{!signed&&<CTA to="/login">Sign In</CTA>}</>:
 pathname.endsWith('profile')?<Fields fields={profileFields} initial={profile} submit={v=>{save({profile:v});toast.success('Demo profile saved')}} label="Save Profile"/>:
 pathname.endsWith('addresses')?<Addresses/>:orders.length?orders.map(o=><Link className="panel row" key={o.id} to={'/account/orders/'+o.id}>{o.id} · {money(o.total)} <span>View →</span></Link>):<Empty title="No orders yet"/>}</div></div></Page>
}
