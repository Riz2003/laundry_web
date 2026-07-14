import "./Testimonials.css";
import { FaStar } from "react-icons/fa";

const reviews = [

{
name:"Mohamed Rizwan",

review:"Excellent laundry service. Pickup was on time and delivery was quick.",

image:"https://i.pravatar.cc/150?img=1"

},

{
name:"Priya Sharma",

review:"Professional service with affordable pricing. Highly recommended.",

image:"https://i.pravatar.cc/150?img=5"

},

{
name:"John David",

review:"My clothes looked completely new after dry cleaning.",

image:"https://i.pravatar.cc/150?img=8"

}

];

function Testimonials(){

return(

<section className="testimonial">

<h2>What Our Customers Say</h2>

<p>Trusted by thousands of happy customers.</p>

<div className="testimonial-grid">

{

reviews.map((item,index)=>(

<div className="testimonial-card" key={index}>

<img src={item.image} alt={item.name}/>

<div className="stars">

<FaStar/>

<FaStar/>

<FaStar/>

<FaStar/>

<FaStar/>

</div>

<p>{item.review}</p>

<h3>{item.name}</h3>

</div>

))

}

</div>

</section>

)

}

export default Testimonials;