export const profileFields=['Full name','Mobile','Email']
export const addressFields=[...profileFields,'PIN code','Address','Landmark','City','State','Address type']
export function Fields({fields,initial={},submit,label}){
 return <form className="fields" onSubmit={e=>{e.preventDefault();submit(Object.fromEntries(new FormData(e.currentTarget)))}}>
 {fields.map(k=><label key={k}>{k}{k==='Landmark'?' (optional)':''}
 {k==='Address type'?<select name={k} defaultValue={initial[k]}><option>Home</option><option>Work</option><option>Other</option></select>:
 k==='Message'?<textarea name={k} required minLength={5}/>:
 <input name={k} defaultValue={initial[k]} required={k!=='Landmark'} minLength={2} maxLength={120} type={k==='Email'?'email':k==='Mobile'?'tel':'text'}
 inputMode={['Mobile','PIN code'].includes(k)?'numeric':undefined}
 pattern={({Mobile:'[6-9][0-9]{9}','PIN code':'[1-9][0-9]{5}',Email:'.+@.+[.].+'})[k]||'.*\\S.*'}
 title={k==='Mobile'?'Enter a ten-digit Indian mobile number':k==='PIN code'?'Enter a six-digit PIN code':undefined}/>}</label>)}
 <button className="btn">{label}</button></form>
}
export function Address({data:a}){return <address>{a['Full name']} · {a['Address type']}<br/>{[a.Address,a.Landmark,a.City,a.State,a['PIN code']].filter(Boolean).join(', ')}<br/>{a.Mobile} · {a.Email}</address>}
