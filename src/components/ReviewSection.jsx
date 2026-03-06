import React from "react";

const ReviewSection = () => {

const reviews = [
{
name:"Rahul",
text:"Great platform! Found a plumber quickly."
},
{
name:"Priya",
text:"Very easy to book services."
},
{
name:"Arjun",
text:"Trusted professionals and fast service."
}
];

return(

<div style={{
background:"#f1f5f9",
padding:"80px 10%",
textAlign:"center"
}}>

<h2>User Reviews</h2>

<div style={{
display:"grid",
gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",
gap:"30px",
marginTop:"40px"
}}>

{reviews.map((review,index)=>(

<div
key={index}
style={{
background:"white",
padding:"30px",
borderRadius:"10px",
boxShadow:"0 4px 15px rgba(0,0,0,0.1)"
}}
>

<p>{review.text}</p>

<h4>- {review.name}</h4>

</div>

))}

</div>

</div>

);

};

export default ReviewSection;