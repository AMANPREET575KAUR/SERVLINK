import React from "react";

const Register = () => {

const inputStyle = {
padding:"10px",
width:"250px",
margin:"10px"
};

return(

<div style={{padding:"100px",textAlign:"center"}}>

<h2>Register</h2>

<input placeholder="Name" style={inputStyle}/>

<br/>

<input placeholder="Email" style={inputStyle}/>

<br/>

<input placeholder="Password" type="password" style={inputStyle}/>

<br/>

<button style={{
padding:"10px 25px",
background:"#2563eb",
color:"white",
border:"none",
borderRadius:"6px"
}}>
Register
</button>

</div>

);

};

export default Register;