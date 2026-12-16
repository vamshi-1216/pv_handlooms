import {useLocation} from 'react-router-dom'
import toast from 'react-hot-toast'
import {brand,loom,banners,policies} from '../config/site'
import {Fields} from '../components/Forms'
import {Page,Photo,CTA,enquire,Accordion} from '../components/UI'

const faq=[
 ['Products · Is a blouse included?','The product specifications list blouse length and finish. Colours and textures shown in this preview are illustrative.'],
 ['Shipping · When will my order arrive?','Enter a six-digit PIN on a product page for a sample estimate. No parcels are dispatched.'],
 ['Orders · How do I track an order?','Open My Orders on the same browser, select the order and choose Track Order.'],
 ['Payments · Will I be charged?','No. Select a payment method without entering any credentials.'],
 ['Returns · How do I request a return?','See the provisional return policy. Demo orders cannot be returned.']]
export default function Info(){
 const key=useLocation().pathname.slice(1),policy=policies[key]
 if(policy)return <Page title={policy[0]}><div className="prose"><strong>Provisional · Requires business approval</strong><p>{policy[1]}</p></div></Page>
 if(key==='faq')return <Page title="Frequently Asked Questions"><Accordion rows={faq}/></Page>
 if(key==='contact')return <Page title="Contact Us & Visit Store"><div className="split"><div><p>Demo form · Use fictional details only.</p><Fields fields={['Full name','Email','Message']} label="Submit Enquiry" submit={()=>toast.success('Demo enquiry complete. Nothing was sent.')}/></div>
 <div className="panel stack"><h2>Store location</h2><p>{brand.address} · {brand.hours}</p><p>{brand.phone} · {brand.email}</p><button className="under" onClick={enquire}>WhatsApp Enquiry</button><Photo image={banners[2]} alt="Teal silk collection"/></div></div></Page>
 const craft=key==='craftsmanship'
 return <Page title={craft?'Our Craftsmanship':'Our Story'}><div className="split editorial"><Photo image={craft?loom:banners[0]} alt={craft?'Handloom in use':'Bhargava Handlooms silk edit'}/><div className="prose"><small>Bhargava Handlooms</small>
 {craft?<><h2>Between warp and weft</h2><p>The warp runs the length of the loom. Each pass of the shuttle carries the weft across it, building a surface one line at a time.</p><h3>Silk, cotton and zari</h3><p>Silk catches the light along a pleat. Cotton holds a quieter, more matte line. A weaver can introduce metallic zari threads at the edge or carry them across the field in tiny repeating motifs.</p><CTA to="/sarees">Shop the Weaves</CTA></>:<><h2>{brand.tagline}</h2><p>A saree can mark a wedding morning or become the familiar cotton you reach for on a Monday. We make room for both in the Bhargava Handlooms collection.</p><h3>Our philosophy</h3><p>We look for balance between the weight of a border and the fall of a drape. Our vision is a wardrobe of Indian weaves that feel personal from the first wear and grow more familiar with time.</p><CTA to="/craftsmanship">Our Craftsmanship</CTA></>}</div></div></Page>
}
