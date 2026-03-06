import React from "react"

const Login = () => {

return(

<div style={{
display:"flex",
justifyContent:"center",
alignItems:"center",
height:"100vh"
}}>

<div style={{
padding:"40px",
background:"#f1f5f9",
borderRadius:"10px",
width:"350px"
}}>

<h2>Login</h2>

<input placeholder="Email" style={input}/>

<input placeholder="Password" type="password" style={input}/>

<button style={btn}>Login</button>

</div>

</div>

)

}

const input={
width:"100%",
padding:"10px",
marginTop:"15px"
}

const btn={
marginTop:"20px",
padding:"10px",
width:"100%",
background:"#2563eb",
color:"white",
border:"none"
}

export default Login