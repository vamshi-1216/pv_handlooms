import {portraits} from '../config/site'
export const money=n=>'₹'+n.toLocaleString('en-IN')
export const slug=s=>s.toLowerCase().replaceAll(' ','-')
export const weave='Kanjivaram Banarasi Pochampally Gadwal Uppada Venkatagiri'.split(' ')
export const fabric=['Pure Silk','Cotton','Silk Cotton','Linen','Organza','Tissue']
export const occasion=['Bridal','Wedding','Festive','Party Wear','Office Wear','Everyday Wear']
export const hues={Maroon:'#651D32',Green:'#195346',Pink:'#d87891',Gold:'#c79943',Blue:'#274884',Red:'#b22a2c',Purple:'#65366e',Ivory:'#fff5dc',Black:'#262321',Yellow:'#efb92c'}
const shades='Maroon Green Pink Gold Blue Red Purple Red Ivory Green Pink Gold Blue Black Red Green Pink Ivory Green Yellow Purple Blue Ivory Maroon Pink Ivory Gold Blue Green Purple Ivory Pink Yellow Black Green Blue'.split(' ')
const names='Aarohi Meera Gulabi Kanaka Neela Sindoor Tara Radhika Bela Vanya Fiza Sonal Nila Kajal Laali Harini Aditi Jaya Pallavi Kesar Ira Yamuna Swara Rani Padmini Chandni Suvarna Maya Nitya Lavanya Shweta Anaika Diya Amrita Tulsi Ganga'.split(' ')
const prices=[24999,18400,16999,34999,21900,28990,12999,23800,14999,16500,9890,11800,4490,3699,5499,7299,2999,1999,8290,6500,11990,7999,5299,9490,5999,4299,8999,6990,7499,5400,1599,1299,999,2199,1899,1790]
export const collections=[
['The Bridal Edit',7,'Vermilion and luminous gold for the wedding ceremony.',p=>p.occasion==='Bridal'],
['Royal Kanjivaram',1,'Temple borders in the colours of precious stones.',p=>p.weave===weave[0]],
['Timeless Banarasi',6,'An intricate garden of woven flowers.',p=>p.weave===weave[1]],
['Pochampally Heritage',12,'Rhythmic geometry and bold contrasts in ikat.',p=>p.weave===weave[2]],
['Everyday Cotton',34,'Airy drapes and quiet checks for long days.',p=>p.fabric==='Cotton'],
['Festive Elegance',19,'Jewel tones for evenings lit by diyas.',p=>p.occasion==='Festive'],
['Contemporary Weaves',24,'A softer palette for modern celebrations.',p=>['Organza','Tissue','Linen'].includes(p.fabric)],
['The Royal Silk Collection',3,'Silk with a sculptural drape.',p=>p.fabric==='Pure Silk'],
['The Heritage Edit',23,'Contrasting borders and traditional motifs.',p=>['Gadwal','Pochampally'].includes(p.weave)],
['Everyday Elegance',31,'Light weaves to wear on repeat.',p=>p.occasion.endsWith('Wear')&&p.occasion!=='Party Wear']
].map(([title,id,desc,match])=>({title,id,desc,match,path:'/collections/'+slug(title)}))
const fabricsByWeave=[
 ['Pure Silk','Pure Silk','Pure Silk','Pure Silk','Pure Silk','Pure Silk'],
 ['Pure Silk','Pure Silk','Pure Silk','Pure Silk','Tissue','Tissue'],
 ['Silk Cotton','Silk Cotton','Pure Silk','Silk Cotton','Cotton','Linen'],
 ['Silk Cotton','Silk Cotton','Pure Silk','Silk Cotton','Silk Cotton','Silk Cotton'],
 ['Organza','Organza','Tissue','Pure Silk','Pure Silk','Organza'],
 ['Cotton','Cotton','Cotton','Linen','Cotton','Cotton']
]
const occasionsByWeave=[
 ['Bridal','Wedding','Festive','Bridal','Wedding','Bridal'],
 ['Wedding','Bridal','Wedding','Festive','Party Wear','Festive'],
 ['Office Wear','Party Wear','Festive','Party Wear','Festive','Everyday Wear'],
 ['Festive','Festive','Wedding','Festive','Wedding','Festive'],
 ['Party Wear','Party Wear','Wedding','Festive','Party Wear','Festive'],
 ['Everyday Wear','Office Wear','Everyday Wear','Office Wear','Office Wear','Everyday Wear']
]
export const products=prices.map((price,id)=>{
 const group=Math.floor(id/6), w=weave[group], f=fabricsByWeave[group][id%6], colour=shades[id]
 const name=names[id]+' '+colour+' '+w+' Saree'
 const o=occasionsByWeave[group][id%6]
 const originalPrice=id%3===1?Math.round(price*1.34):id%4===0?Math.round(price*1.15):price
 const image=portraits[id]
 return {id,name,slug:slug(name),category:'Sarees',weave:w,fabric:f,colour,occasion:o,price,originalPrice,discount:Math.round(100*(1-price/originalPrice)),
 collection:collections[[1,2,3,8,6,4][group]].title,images:[image,{...image,detail:true}],stock:id===29?0:3+id%5,rating:(4.5+id%5/10).toFixed(1),reviewCount:12+id*3%71,
 isNew:[0,8,12,19,24,31,4,9].includes(id),isBestSeller:[1,7,10,14,18,23,26,34].includes(id),
 sareeLength:'5.5 m',sareeWidth:'1.14 m',blousePiece:'Matching unstitched blouse piece, 80 cm',zariType:f==='Cotton'?'Fine woven border':'Gold-tone zari',SKU:'BH-'+(1001+id),
 careInstructions:f==='Cotton'?'Hand wash separately in cold water and dry in shade.':'Dry clean only. Store folded in muslin, away from sunlight.',
 description:'A '+colour.toLowerCase()+' '+f.toLowerCase()+' drape with '+['temple-inspired borders','trailing floral motifs','graphic ikat patterns','a contrasting woven edge','a soft, luminous finish','delicate linear details'][group]+'. Pair with '+(group===5?'simple silver studs.':'antique gold earrings.')}}
)
export const search=(q='')=>products.filter(p=>q.trim().toLowerCase().split(/\s+/).every(word=>[p.name,p.fabric,p.occasion,p.collection,p.category].join(' ').toLowerCase().includes(word)))
export const groups={fabric,weave,occasion}
export const ranges={'Under ₹2,000':p=>p.price<2000,'₹2,000–₹5,000':p=>p.price>=2000&&p.price<5000,'₹5,000–₹10,000':p=>p.price>=5000&&p.price<=10000,'Above ₹10,000':p=>p.price>10000,'Under ₹5,000':p=>p.price<5000,'Under ₹10,000':p=>p.price<10000}
export const priceLink=v=>'/sarees?price='+encodeURIComponent(v)
