import "./DashboardCards.css";

import {
  FaBoxOpen,
  FaClock,
  FaCheckCircle,
  FaWallet
} from "react-icons/fa";

const cards = [

{
title:"Total Orders",

value:"125",

// icon:<FaBoxOpen />,

color:"#2563eb",

subtitle:"+12% this month"

},

{
title:"Pending Orders",

value:"18",

// icon:<FaClock />,

color:"#f59e0b",

subtitle:"4 Today"

},

{
title:"Completed",

value:"107",

// icon:<FaCheckCircle />,

color:"#10b981",

subtitle:"+8%"

},

{
title:"Total Spent",

value:"₹18,500",

// icon:<FaWallet />,

color:"#8b5cf6",

subtitle:"Current Month"

}

];

function DashboardCards(){

return(

<div className="cards-grid">

{

cards.map((card,index)=>(

<div className="dashboard-card" key={index}>

<div className="card-top">

<div>

<h4>{card.title}</h4>

<h2>{card.value}</h2>

<p>{card.subtitle}</p>

</div>

<div
className="card-icon"
style={{
background:card.color
}}
>

{card.icon}

</div>

</div>

</div>

))

}

</div>

)

}

export default DashboardCards;