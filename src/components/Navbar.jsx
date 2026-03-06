import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {

const navStyle = {
display:"flex",
justifyContent:"space-between",
alignItems:"center",
padding:"15px 10%",
background:"#1e3a5f",
color:"white"
};

const linkStyle = {
color:"white",
textDecoration:"none",
marginLeft:"20px",
fontSize:"16px"
};

return (

<div style={navStyle}>

<h2>ServiceHub</h2>

<div>
<Link to="/" style={linkStyle}>Home</Link>
<Link to="/services" style={linkStyle}>Services</Link>
<Link to="/login" style={linkStyle}>Login</Link>
<Link to="/register" style={linkStyle}>Register</Link>
</div>

</div>

);

};

export default Navbar;