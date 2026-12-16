export const brand={name:'Bhargava Handlooms',logo:'/bhargava.svg',tagline:'Timeless Weaves. Timeless Elegance.',phone:'Phone pending',email:'Email pending',address:'Store address pending',hours:'Opening hours pending',whatsapp:null,social:{Instagram:null,Facebook:null}}
export const notices=['Complimentary Shipping Above ₹2,999','Explore Our Exclusive Wedding Collection','Discover the Beauty of Timeless Indian Weaves']
export const promises=['Authentic Handloom Weaves','Secure Shopping','Pan India Delivery','Dedicated Customer Support']
export const banners=[0,1,2].map(n=>'/images/banners/'+n+'.png')
export const loom='/images/heritage/loom.png'
export const portraits=Array.from({length:36},(_,id)=>({src:'/images/products/'+Math.floor(id/6)+'.png',cell:id%6}))
export const policies={
'shipping-policy':['Shipping Policy','The preview estimates ₹99 delivery for orders up to ₹2,999 and complimentary shipping above this amount before coupons. Allow five to seven days in the sample timeline. Dispatch windows and serviceable locations await approval.'],
'return-policy':['Return and Exchange Policy','Keep the saree unworn with its tags and packaging. Contact the store with an order number to request a review. Eligibility, deadlines and refund methods await approval.'],
'privacy-policy':['Privacy Policy','This demonstration saves shopping preferences, sample addresses, profile edits and orders in this browser. Clear site data to remove them. Use fictional details only. Google Fonts is loaded externally.'],
terms:['Terms and Conditions','This catalogue is for presentation only. Images, prices, stock and reviews are illustrative. Placing a demo order creates no purchase or delivery obligation.']
}
