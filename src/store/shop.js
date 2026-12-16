import {create} from 'zustand'
import {persist} from 'zustand/middleware'
import toast from 'react-hot-toast'
import {products} from '../data/catalog'
export const useShop=create(persist((set,get)=>({
 bag:{},wishes:[],recent:[],queries:[],coupon:false,orders:[],addresses:[],profile:{},signed:false,
 save:set,
 remember:(key,value)=>set(s=>({[key]:[value,...s[key].filter(v=>v!==value)].slice(0,8)})),
 wish:id=>set(s=>({wishes:s.wishes.includes(id)?s.wishes.filter(x=>x!==id):[id,...s.wishes]})),
 change:(id,qty)=>{
 const bag={...get().bag}
 if(qty>products[id].stock){toast.error('Only '+products[id].stock+' available');return false}
 if(qty>0)bag[id]=qty
 else delete bag[id]
 set({bag,coupon:!!Object.keys(bag).length&&get().coupon})
 return true
 },
 add:(id,n=1)=>get().change(id,(get().bag[id]||0)+n)
}),{name:'bhargava-demo-v1'}))
export const usePanel=create(set=>({panel:null,open:panel=>set({panel}),close:()=>set({panel:null})}))
export function totals({bag,coupon}){
 const items=Object.entries(bag).map(([id,qty])=>({...products[id],qty}))
 const subtotal=items.reduce((a,p)=>a+p.qty*p.price,0)
 const discount=coupon?Math.round(subtotal*.1):0, shipping=subtotal&&subtotal<=2999?99:0
 return {items,subtotal,discount,shipping,total:subtotal-discount+shipping}
}
