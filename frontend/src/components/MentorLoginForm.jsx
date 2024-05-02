import React from 'react'
import {Link} from 'react-router-dom'
const MentorLoginForm = () => {
  return (
    <div style={{color: "#215681",width: "700px",margin: "auto", backgroundColor: "#FFFFFF",borderRadius: "6px", boxShadow: "5px 5px 5px rgba(0, 0, 0, 0), 0 0 5px #ccc", padding: "20px", textAlign: "center", marginTop: "20px"}}>
         <div style={{display: "flex"}}>
          <Link to="/" className='custom-button' style={{textAlign: "left", fontSize: "15px",textDecoration: "none", marginBottom: "0", marginTop: "0"}} >Back</Link>
        </div>
        <form>
        <span style={{fontSize: 25}}>Mentor Login Page</span>
          <div style={{marginTop: "10px"}}>
            <label style={{fontSize: 20, width: "130px", textAlign: "left"}}><span>User ID</span></label>
            <input type='text' style={{border: "0", borderBottom: "solid #215681 1px"}} placeholder='Faculty Email Address'></input>
          </div>
          <div>
            <label style={{fontSize: 20, width: "130px", textAlign: "left"}}><span >Password</span></label>
            <input type='password' style={{border: "0", borderBottom: "solid #215681 1px"}}></input>
          </div>
          <div>
            <Link to="/mentorDashboard">
              <input type='submit' className='custom-button' style={{marginTop: "20px"}}></input>
            </Link>
          </div>
        </form>
    </div>
  )
}

export default MentorLoginForm