const {getCertificateIDofStudentFromDB,deleteCertificateLinkFieldFromDB,deleteCertificateFromDBStorage,checkIfCertificateExistInStorage,checkIfCertificateExists, addCertificateToDB, getCertificatesOfStudentFromDB, getAllCertificatesFromDB, updateCertificateInDB, deleteCertificateFromDB, approveCertificate,uploadCertificateFileToStorage } = require('../models/certificateModel');
const { getAuth } = require('firebase/auth');

const addCertificate = async (req, res) => {
    try {
        console.log(req.body);
        
        const certficate = {};
        for (const key in req.body) {
            certficate[String(key)] = req.body[key];
        }
        if(!certficate.studentemail || !certficate.certificatename){
            const reply = { "error": { "code": 401, "message": "Certificate Name and Student Email not provided" } }
            return res.status(401).json(reply);
        }
        if((await getCertificateIDofStudentFromDB(certficate.studentemail,certficate.certificatename) ) )
        {
            const reply = { "error": { "code": 401, "message": "Certificate already exists!" } }
            return res.status(401).json(reply);
        }
        //console.log(certficate);   
        //const result = await addCertificateToDB(certficate.certificateid, certficate);
        const result = await addCertificateToDB(certficate);
        
        const file = req.file; //File is being uploaded using multer
        if(file)
        {
            const certificateobj = await getCertificateIDofStudentFromDB(certficate.studentemail,certficate.certificatename);
            const certificateid = certificateobj.certificateid;
            const metadata = {
                contentType : file.mimetype,
            };
            const downloadURL = await uploadCertificateFileToStorage(certificateid, file,metadata);
            console.log(downloadURL);
            certficate["certificatelink"] = downloadURL;
            //console.log(cer)
            await updateCertificateInDB(certificateid, certficate);
        }
        console.log(result);
        const successRes = {
            success: true,
            message: "Certificate Added Successfully!",
            data: certficate
        };
        return res.status(200).json(successRes);
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Internal Server Error",
            details: error.message
        });
    }
};
const getCertificateIDofStudent = async (req,res)=>{
    const {certificatename, studentemail} = req.body;
    if(!certificatename || !studentemail){
        const reply = { "error": { "code": 401, "message": "Certificate Name and Student Email not provided" } }
        return res.status(401).json(reply);
    }
    try{
        const certficateobj = await getCertificateIDofStudentFromDB(studentemail,certificatename);
        if(!certficateobj){
            const reply = { "error": { "code": 404, "message": "Certificate does not exist!" } }
            return res.status(401).json(reply);            
        }
        const successRes = {
            success: true,
            message: "Certificate exists in database!",
            //data: { certificateid : certficateobj.certificateid }
            data : certficateobj
        };
        return res.status(200).json(successRes);
    }
    catch(error){
        console.log(error.message);
        const reply = { "error": { "code": 500, "message": "Internal Server Error" } }
        return res.status(500).json(reply);
    }
    
}
/*
const addCertificate = async (req, res) => {
    try {
        const certficate = {};
        for (const key in req.body) {
            certficate[String(key)] = req.body[key];
        }

        const result = await addCertificateToDB(certficate.certificateid, certficate);
        console.log(result);
        const successRes = {
            success: true,
            message: "Certificate Added Successfully!",
            data: certficate
        };
        return res.status(200).json(successRes);
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Internal Server Error",
            details: error.message
        });
    }
};
*/
const updateCertificate = async (req, res) => {
    try {
        const certficate = {};
        for (const key in req.body) {
            certficate[String(key)] = req.body[key];
        }

        const result = await updateCertificateInDB(certficate.certificateid, certficate);
        const successRes = {
            success: true,
            message: "Certificate updated Successfully!",
            data: certficate
        };
        return res.status(200).json(successRes);
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Internal Server Error",
            details: error.message
        });
    }
};

const deleteCertificate = async(req, res) => {
    try {
        const { certificateid } = req.body;
        if (!certificateid) {
            return res.status(400).json({
                error: "Bad Request",
                details: "certificateid is required"
            });
        }
        console.log(certificateid);
        const result = await deleteCertificateFromDB(certificateid);
        const successRes = {
            success: true,
            message: "Certificate deleted Successfully!",
            // data: updateData
        };
        return res.status(200).json(successRes);
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Internal Server Error",
            details: error.message
        });
    }
};


const getCertificatesOfStudent = async (req, res) => {
    try {
        const {studentemail} = req.body;

        if (!studentemail) {
            return res.status(400).json({
                error: "Bad Request",
                details: "studentemail is required"
            });
        }
       
        const result = await getCertificatesOfStudentFromDB(studentemail);

        if (!result) {
            return res.status(500).json({
                error: "Internal Server Error",
                details: "Error while getting certificate from database"
            });
        }

        const successRes = {
            success: true,
            message: "Certificate got Successfully!",
            data: result
        };
        return res.status(200).json(successRes);
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Internal Server Error",
            details: error.message
        });
    }
};

const getAllCertificates = async (req, res) => {
    try {       
        const result = await getAllCertificatesFromDB();

        if (!result) {
            return res.status(500).json({
                error: "Internal Server Error",
                details: "Error while getting certificate from database"
            });
        }

        const successRes = {
            success: true,
            message: "All Certificate got Successfully!",
            Data: result
        };
        return res.status(200).json(successRes);
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Internal Server Error",
            details: error.message
        });
    }
};

/*const approveCertificateStatus = async(req, res) => {
    try{
    const approvalData = req.body;
    const result = await approveCertificate(approvalData.certificateid, approvalData.mentoremail, approvalData.status);
    if (!result) {
        return res.status(500).json({
            error: "Internal Server Error",
            details: "Error while approvind certificate from database"
        });
    }

    const successRes = {
        success: true,
        message: "Certificate approved Successfully!",
        Data: result
    };
    return res.status(200).json(successRes);
    }
    catch(error){
        console.error(error);
        return res.status(500).json({
            error: "Internal Server Error",
            details: error.message
        });
    }
};*/

const approveCertificateStatusOfStudent = async (req, res) => {
    try {
        const { certificateid, certficateApprovalStatus } = req.body;
        const updatedCertificateObj = { certificateid, certficateApprovalStatus };

        const result = await updateCertificateInDB(certificateid, updatedCertificateObj);
        const successRes = {
            success: true,
            message: "Certificate updated Successfully!",
            data: updatedCertificateObj
        };
        return res.status(200).json(successRes);
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Internal Server Error",
            details: error.message
        });
    }
};
const uploadCertificateFile = async (req, res) => {
    try {
        const file = req.file; //File is being uploaded using multer
        const {certificateId,studentemail,mentoremail} = req.body;
        if(!certificateId)
        {
            const reply = { "error": { "code": 401, "message": "CertificateID not provided" } }
            return res.status(401).json(reply);
        }
        if(  !(await checkIfCertificateExists(certificateId)) )
        {
            const reply = { "error": { "code": 404, "message": "Certificate does not exist!" } }
            return res.status(404).json(reply);
        }
        if(!studentemail || !mentoremail)
        {
            const reply = { "error": { "code": 401, "message": "Student and Mentor email not provided" } }
            return res.status(401).json(reply);
        }

        //console.log(certificateId);
        if (!file) {
            const reply = { "error": { "code": 401, "message": "No file uploaded" } }
            return res.status(401).json(reply);
        }

        /*we will get certificateid from body because 
        an entry already exists in certificate table 
        if this endpoint is called*/
        //const certificateId = new Date().getTime().toString(); // Unique ID for certificate
        const metadata = {
            contentType : file.mimetype,
        };
        const downloadURL = await uploadCertificateFileToStorage(certificateId, file,metadata);

        const certificateData = {
            fileURL: downloadURL,
            uploadTime: new Date().toISOString(),
            certificateid: certificateId
        };
        await updateCertificateInDB(certificateId,{ certificatelink : downloadURL})

        const successRes = {
            success: true,
            message: "Certificate uploaded and saved successfully!",
            data: certificateData
        };
        return res.status(200).json(successRes);
    } catch (error) {
        console.error(error);
        const reply = { "error": { "code": 500, "message": "Internal Server Error" } }
        return res.status(500).json(reply);
    }
};
const deleteCertificateFile = async (req,res)=>
{
    try{
    const {certificateId} = req.body;
    if(!certificateId)
    {
        const reply = { "error": { "code": 401, "message": "CertificateID not provided" } }
        return res.status(401).json(reply);
    }
    if(  !(await checkIfCertificateExists(certificateId)) )
    {
        const reply = { "error": { "code": 404, "message": "Certificate does not exist!" } }
        return res.status(404).json(reply);
    }
    if( !(await checkIfCertificateExistInStorage(certificateId)))
    {
        const reply = { "error": { "code": 404, "message": "Certificate file does not exist in storage!" } }
        return res.status(404).json(reply);
    }
    await deleteCertificateFromDBStorage(certificateId);
    console.log("\n\ndeleted from db storage!")
    await deleteCertificateLinkFieldFromDB(certificateId,"certificatelink")
    const successRes = {
        success: true,
        message: "Certificate file deleted successfully!"
    };
    return res.status(200).json(successRes);
    }
    catch(error){
        console.log(error.message);
        const reply = { "error": { "code": 500, "message": "Internal Server Error" } }
        return res.status(500).json(reply);
    }


}
module.exports = {getCertificateIDofStudent, deleteCertificateFile,addCertificate, getCertificatesOfStudent, getAllCertificates, updateCertificate, deleteCertificate, approveCertificateStatusOfStudent,uploadCertificateFile };
