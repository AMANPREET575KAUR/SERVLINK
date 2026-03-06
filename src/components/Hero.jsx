import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {

const heroStyle = {
height: "90vh",
display: "flex",
alignItems: "center",
justifyContent: "center",
textAlign: "center",
backgroundImage:
"url(https://images.unsplash.com/photo-1521791136064-7986c2920216)",
backgroundSize: "cover",
backgroundPosition: "center",
color: "white"
};

const buttonStyle = {
padding: "14px 28px",
fontSize: "18px",
background: "#2563eb",
border: "none",
borderRadius: "8px",
color: "white",
cursor: "pointer"
};

return (

<>
{/* HERO SECTION */}

<div style={heroStyle}>

<div>

<h1 style={{fontSize:"52px"}}>Find Trusted Services Near You</h1>

<p style={{fontSize:"20px",marginBottom:"30px"}}>
Book plumbers, tutors, electricians and more instantly
</p>

<Link to="/services">
<button style={buttonStyle}>Explore Services</button>
</Link>

</div>

</div>

{/* ABOUT SECTION */}

<div
style={{
padding: "100px 10%",
display: "flex",
alignItems: "center",
justifyContent: "center",
gap: "50px",
flexWrap: "wrap"
}}
>

{/* ABOUT TEXT */}

<div style={{flex:1,minWidth:"300px"}}>

<h2 style={{
fontSize:"40px",
marginBottom:"20px",
color:"#0f172a"
}}>
About Our Platform
</h2>

<p style={{
fontSize:"18px",
lineHeight:"1.7",
color:"#475569"
}}>
Our Service Marketplace connects users with trusted professionals
like plumbers, electricians, tutors, cleaners and many more.
</p>

<p style={{
fontSize:"18px",
lineHeight:"1.7",
marginTop:"15px",
color:"#475569"
}}>
Users can easily browse services, book professionals instantly,
and get work done quickly. Service providers can register
their skills and grow their business through our platform.
</p>

</div>

{/* ABOUT IMAGE */}

<div
style={{
flex:1,
minWidth:"300px",
height:"350px",
borderRadius:"20px",
backgroundImage:
"linear-gradient(rgba(0,0,0,0.3),rgba(0,0,0,0.3)), url(https://images.unsplash.com/photo-1581094794329-c8112c4e5190)",
backgroundSize:"cover",
backgroundPosition:"center"
}}
>
</div>

</div>

</>

);

};

export default Hero;