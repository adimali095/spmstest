const express = require("express");
const {getCertificateIDofStudent,addCertificate, getCertificatesOfStudent, getAllCertificates, updateCertificate, deleteCertificate, approveCertificateStatusOfStudent,uploadCertificateFile,deleteCertificateFile} = require("../controllers/certificateController");
const {extractToken} = require("../auth/authMiddleware");
const {upload}= require("../middleware/middleware.js");
const router = express.Router();

router.get("/", getAllCertificates);
router.get("/get", extractToken, getCertificatesOfStudent);
router.post("/getid", extractToken, getCertificateIDofStudent);
router.post("/add", extractToken,upload.single("certificateFile"), addCertificate); // Can contain certificate file
router.post("/update", extractToken, updateCertificate);
router.post("/delete", extractToken, deleteCertificate);
router.post("/approve", extractToken, approveCertificateStatusOfStudent);
router.post("/upload", extractToken,upload.single("certificateFile"),uploadCertificateFile); //For certificate file only
router.post("/deleteFile", extractToken,deleteCertificateFile); //For certificate file only

module.exports = router;