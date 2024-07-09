import React from 'react'
import certificate from "../assets/image.png"
const ViewCertificate = () => {
    return (
        <>
          <h4 style={{textAlign: "center"}}>Certificate View</h4>
          <img src={certificate} alt='certificate' height={"350px"} style={{display: "flex", flexDirection: "column",margin: "auto"}}></img>
          {/* <div style={{display: "flex", justifyContent: "center"}}>
            <button className='custom-button'>Accept</button>
            <button className='custom-button'>Reject</button>
            <button className='custom-button'>Hold</button>
          </div> */}
        </>
      )
}

export default ViewCertificate