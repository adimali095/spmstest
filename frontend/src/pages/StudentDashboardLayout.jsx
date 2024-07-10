import React from 'react'
import { Outlet, Link } from 'react-router-dom'
const StudentDashboardLayout = () => {
  return (
    <div style={{color: "#215681",width: "1100px",margin: "auto", backgroundColor: "#FFFFFF",borderRadius: "6px", boxShadow: "5px 5px 5px rgba(0, 0, 0, 0), 0 0 5px #ccc", padding: "20px", marginTop: "20px"}}>
        <h2 style={{textAlign: "center", margin: "0 0 20px"}}>Student Dashboard</h2>
        <Link to="." className='custom-button' style={{textAlign: "left", fontSize: "15px",textDecoration: "none", marginBottom: "0", marginTop: "0"}} >Home</Link>
        <Link to="uploadCertificate" className='custom-button' style={{textAlign: "left", fontSize: "15px",textDecoration: "none", marginBottom: "0", marginTop: "0"}} >Upload Certificate</Link>
        <Link to="uploadProjectData" className='custom-button' style={{textAlign: "left", fontSize: "15px",textDecoration: "none", marginBottom: "0", marginTop: "0"}} >Upload Project Data</Link>

        <hr/>
        <Outlet/>
    </div>
  )
}

export default StudentDashboardLayout