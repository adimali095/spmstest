import React from 'react'
import { Link } from 'react-router-dom'
const LoginSelection = () => {
  return (
    <div style={{textAlign: "center"}}>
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