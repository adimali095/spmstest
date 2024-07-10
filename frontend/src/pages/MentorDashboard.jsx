import React from 'react'
<<<<<<< HEAD

const MentorDashboard = () => {
  const tileHeaderStyle = {fontSize: "20", padding: "5px", marginTop: "0",color: "white", backgroundColor: "#215681", borderTopLeftRadius: "5px", borderTopRightRadius: "5px",textAlign: "center"};
  return (
    <div style={{color: "#215681",width: "1100px",margin: "auto", backgroundColor: "#FFFFFF",borderRadius: "6px", boxShadow: "5px 5px 5px rgba(0, 0, 0, 0), 0 0 5px #ccc", padding: "20px", marginTop: "20px"}}>
      <h2 style={{textAlign: "center", margin: "0 0 10px"}}>Mentor Dashboard</h2>
      <section className='section' style={{display: "flex"}}>
=======
import {Link} from 'react-router-dom'
const MentorDashboard = () => {
  const tileHeaderStyle = {fontSize: "20", padding: "5px", marginTop: "0",color: "white", backgroundColor: "#215681", borderTopLeftRadius: "5px", borderTopRightRadius: "5px",textAlign: "center"};
  return (
    <>
        <section className='section' style={{display: "flex"}}>
>>>>>>> d1673631cc42d39e263879be26939a0543883cc6
                <div style={{border: "solid #215681 1px", width:  '40%', borderRadius: '6px', margin: "5px", backgroundColor: "white"}}>
                    <p style={tileHeaderStyle}><strong>My Mentees</strong></p>
                    {
                        [{name: "Prathamesh Patil",prn: "20UCS055",profile: "mentorDashboard/studentInfo"},
                        {name: "Ajay Khandekar",prn: "21UCS_ _ _",profile: "mentorDashboard/studentInfo"},
                        {name: "Jyoti Sabane", prn: "21UCS_ _ _",profile: "mentorDashboard/studentInfo"},
                        {name: "Aditya Mali", prn: "21UCS_ _ _",profile: "mentorDashboard/studentInfo"}
                        ].map((p)=>(
                            <div style={{color: "#215681", boxShadow: "5px 5px 5px rgba(0, 0, 0, 0), 0 0 5px #ccc", padding: "10px", margin: "10px",backgroundColor: "white"}}>
                                <div style={{display: "flex", justifyContent: "space-between", padding: "0 20px"}}>
                                    <p style={{width: "80px",margin: "0", padding: "0"}}>{p.prn}</p>
                                    <p style={{width: "130px",margin: "0", padding: "0"}}>{p.name}</p>
                                    <a href={p.profile} style={{textDecoration: "none",borderRadius: "4px",border: "solid #215681 1px", padding: "0px 5px"}}>Profile</a>
                                </div>
                            </div>
                        ))
                    }
                </div>
                <div style={{border: "solid #215681 1px", width:  '60%', borderRadius: '6px', margin: "5px"}}>
                    <p style={tileHeaderStyle}><strong>Certificates to Verify</strong></p>
                    {
<<<<<<< HEAD
                        [{studentName: "Ajay Khandekar",eventName: "Anonymous 2k24",type: "2nd Runner Up",organizer: "DKTE TEI", certificateUrl: "/mentorDashboard/verifyCertificate/1"},
                        {studentName: "Prathamesh Patil",eventName: "Pixathon ",type: "Participation",organizer: "NIT Goa", certificateUrl: "/mentorDashboard/verifyCertificate/2"},
                        {studentName: "Ajay Khandekar",eventName: "Tech Symposium",type: "Participation", organizer: "DKTE TEI", certificateUrl: "/mentorDashboard/verifyCertificate/3"},
                        {studentName: "Aditya Mali",eventName: "Hacktober Fest",type: "Contributor", organizer: "Hugging Face AI", certificateUrl: "/mentorDashboard/verifyCertificate/4"}
=======
                        [{certificateId: "001",studentName: "Ajay Khandekar",eventName: "Anonymous 2k24",type: "2nd Runner Up",organizer: "DKTE TEI", certificateUrl: "/mentorDashboard/verifyCertificate/1"},
                        {certificateId: "002",studentName: "Prathamesh Patil",eventName: "Pixathon ",type: "Participation",organizer: "NIT Goa", certificateUrl: "/mentorDashboard/verifyCertificate/2"},
                        {certificateId: "003",studentName: "Ajay Khandekar",eventName: "Tech Symposium",type: "Participation", organizer: "DKTE TEI", certificateUrl: "/mentorDashboard/verifyCertificate/3"},
                        {certificateId: "004",studentName: "Aditya Mali",eventName: "Hacktober Fest",type: "Contributor", organizer: "Hugging Face AI", certificateUrl: "/mentorDashboard/verifyCertificate/4"}
>>>>>>> d1673631cc42d39e263879be26939a0543883cc6
                        ].map((p)=>(
                            <div style={{color: "#215681", boxShadow: "5px 5px 5px rgba(0, 0, 0, 0), 0 0 5px #ccc", padding: "10px", margin: "10px",backgroundColor: "white"}}>
                                <div style={{display: "flex", justifyContent: "space-between", padding: "0 10px"}}>
                                    <span style={{width: "150px"}}>{p.studentName}</span>
                                    <span style={{width: "150px"}}>{p.eventName}</span>
                                    <span style={{width: "150px"}}>{p.organizer}</span>
<<<<<<< HEAD
                                    <a href={p.certificateUrl} style={{textDecoration: "none",margin: "0 5px",borderRadius: "4px",border: "solid #215681 1px", padding: "0px 5px"}}>View</a>
=======
                                    <Link to={p.certificateUrl} style={{textDecoration: "none",margin: "0 5px",borderRadius: "4px",border: "solid #215681 1px", padding: "0px 5px"}}>View</Link>
>>>>>>> d1673631cc42d39e263879be26939a0543883cc6
                                </div>
                            </div>
                        ))
                    }
                </div>
            </section>
<<<<<<< HEAD
    </div>
=======
    </>
>>>>>>> d1673631cc42d39e263879be26939a0543883cc6
  )
}

export default MentorDashboard