import React from 'react'
<<<<<<< HEAD

const VerifyCertificate = () => {
  return (
    <div>VerifyCertificate</div>
=======
import certificate from "./assets/image.png"
const VerifyCertificate = () => {
  return (
    <>
      <h4 style={{textAlign: "center"}}>Certificate Verification</h4>
      <img src={certificate} alt='certificate' height={"350px"} style={{display: "flex", flexDirection: "column",margin: "auto"}}></img>
      <div style={{display: "flex", justifyContent: "center"}}>
        <button className='custom-button'>Accept</button>
        <button className='custom-button'>Reject</button>
        <button className='custom-button'>Hold</button>
      </div>
    </>
>>>>>>> d1673631cc42d39e263879be26939a0543883cc6
  )
}

export default VerifyCertificate