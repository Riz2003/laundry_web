import "./OrderDetails.css";

function OrderDetails() {

const items=[

{
name:"Shirt",
qty:3,
price:240
},

{
name:"Pant",
qty:2,
price:200
},

{
name:"Jacket",
qty:1,
price:180
}

];

return(

<div className="details-page">

<h1>Order Details</h1>

<div className="order-info">

<p><strong>Order ID :</strong> LD1001</p>

<p><strong>Status :</strong> Processing</p>

<p><strong>Payment :</strong> Paid</p>

<p><strong>Order Date :</strong> 15 Jul 2026</p>

</div>

<div className="customer">

<h2>Customer</h2>

<p>Mohamed Rizwan</p>

<p>+91 9876543210</p>

<p>25 Anna Nagar, Chennai</p>

</div>

<div className="items">

<h2>Laundry Items</h2>

{items.map((item,index)=>(

<div className="item-row" key={index}>

<span>{item.name}</span>

<span>x{item.qty}</span>

<span>₹{item.price}</span>

</div>

))}

</div>

<div className="summary">

<div>

<span>Subtotal</span>

<span>₹620</span>

</div>

<div>

<span>Pickup Charge</span>

<span>₹50</span>

</div>

<div>

<span>GST</span>

<span>₹120</span>

</div>

<div>

<span>Discount</span>

<span>-₹50</span>

</div>

<h2>Grand Total ₹740</h2>

</div>

<div className="schedule">

<div>

<h3>Pickup</h3>

<p>20 Jul 2026</p>

<p>10:00 AM</p>

</div>

<div>

<h3>Delivery</h3>

<p>22 Jul 2026</p>

<p>06:00 PM</p>

</div>

</div>

<div className="buttons">

<button>Track Order</button>

<button>Invoice</button>

<button>Rate</button>

<button>Reorder</button>

</div>

</div>

);

}

export default OrderDetails;