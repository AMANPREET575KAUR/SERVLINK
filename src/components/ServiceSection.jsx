import React from "react";
import ServiceCard from "./ServiceCard";

const ServiceSection = () => {

const services = [
{
title:"Plumbing",
image:"https://images.unsplash.com/photo-1581578731548-c64695cc6952"
},
{
title:"Electrician",
image:"https://images.unsplash.com/photo-1504384308090-c894fdcc538d"
},
{
title:"Home Cleaning",
image:"https://images.unsplash.com/photo-1556745757-8d76bdb6984b"
},
{
title:"Tutoring",
image:"https://images.unsplash.com/photo-1584697964403-c5b9d6b9c4a3"
}
];

return(

<div style={{padding:"80px 10%",textAlign:"center"}}>

<h2>Popular Services</h2>

<div style={{
display:"grid",
gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",
gap:"30px",
marginTop:"40px"
}}>

{services.map((service,index)=>(
<ServiceCard key={index} {...service}/>
))}

</div>

</div>

);

};

export default ServiceSection;