import React from "react";

const ServiceCard = ({title,image}) => {

const cardStyle = {
background: "white",
borderRadius: "12px",
boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
overflow: "hidden",
textAlign: "center",
paddingBottom: "20px"
};

return(

<div style={cardStyle}>

<img
src={image}
style={{width:"100%",height:"180px",objectFit:"cover"}}
/>

<h3>{title}</h3>

<button style={{
padding:"10px 20px",
border:"none",
background:"#2563eb",
color:"white",
borderRadius:"6px",
cursor:"pointer"
}}>
Book Now
</button>

</div>

);

};

export default ServiceCard;