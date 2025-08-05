import React from 'react'
import { Button } from 'react-bootstrap'

const Login = () => {
  return (
    <div>
      <div className="container" style={{textAlign: "center", marginTop: "50px", backgroundColor: "#adb9c5ff",
         height: "300px", padding: "20px", width: "500px", borderRadius: "10px"}}>
        <input type="email" placeholder="Email" style={{width:"80%",height:"40px",margin:"20px",borderRadius: "10px",border:"none"}}/>
        <br />
        <input type="password" placeholder="Password" style={{width:"80%",height:"40px",borderRadius: "10px",border:"none"}}/>
        <br />
        <Button variant="primary" style={{width:"50%",height:"40px", margin:"20px",borderRadius: "10px"}}>Login</Button>
      </div>


    </div>
  )
}

export default Login
