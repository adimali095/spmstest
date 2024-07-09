import React from 'react'
import { Link } from 'react-router-dom'
const LoginSelection = () => {
  return (
    <div style={{color: "#215681",width: "700px",margin: "auto", backgroundColor: "#FFFFFF",borderRadius: "6px", boxShadow: "5px 5px 5px rgba(0, 0, 0, 0), 0 0 5px #ccc", padding: "20px", textAlign: "center", marginTop: "20px"}}>
    <h2>
        Login As?
      </h2>
      <div style={{display: "flex", justifyContent: "center"}}>
        <Link to="/studentLogin" style={{textDecoration: "none"}} className='custom-button'>Student</Link>
        <Link to="/mentorLogin" style={{textDecoration: "none"}} className='custom-button'>Mentor</Link>
        <Link to="/parentLogin" style={{textDecoration: "none"}} className='custom-button'>Parent</Link>
      </div>
    </div>
  )
}

export default LoginSelection