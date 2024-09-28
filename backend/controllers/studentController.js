const {
    getAllStudentsFromDB,
    getStudentFromDB,
    addStudentToDB,
    updateStudentInDB,
    deleteStudentFromDB
} = require("../models/studentModel");

const { getProjectsOfStudentFromDB } = require("../models/projectModel");
const { getCertificatesOfStudentFromDB } = require( "../models/certificateModel" );
const { getEventOfStudentFromDB } = require("../models/eventModel");
const { getUserFromDB } = require("../models/userModel");
const { getAllPlatformProgressesOfStudentFromDB } = require("../models/platformProgressModel");

const getAllStudents = async (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    try {
        //console.log(req.token);
        const students = await getAllStudentsFromDB();
        if (!students) {
            const reply = { "error": { "code": 404, "message": "No student resource found" } }
            return res.status(404).json(reply);
        }
        return res.status(200).json({ "success": true, "data": students });
    } catch (error) {
        console.log(error);
        /*
        if(error.code === ""){
            const reply = { "error": { "code": 401, "message": "Not authorized" } }  
            return res.status(401).json(reply);  
        }
        */
        const reply = { "error": { "code": 500, "message": "Internal server error" } }
        return res.status(500).json(reply);
    }
}

const getStudent = async (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    try {
        const { prn } = req.params;
        const studentInfo = await getStudentFromDB(prn);
        if (!studentInfo) {
            var reply = { "error": { "code": 404, "message": "Student resource not found" } }
            return res.status(404).json(reply);
        }
        return res.status(200).json({ "success": true, "data": studentInfo });
    } catch (error) {
        //console.log(error.code);
        if(error.code === "permission-denied"){
            var reply = { "error": { "code": 403, "message": "Access Denied !" } }
            return res.status(500).json(reply);
        }
        var reply = { "error": { "code": 500, "message": "Internal server error" } }
        return res.status(500).json(reply);
    }
}

const addStudent = async (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    console.log("At add student");
    try {
        const student = {};
        for (const key in req.body) {
            student[String(key)] = req.body[key];
        }

        console.log(student);
        const re = await addStudentToDB(student);
        //console.log(re);
        var reply = { "success": true, "Message": "Student data added successfully", "data": student };
        res.status(200).json(reply);
    } catch (error) {
        console.log(error);
        var reply = { "error": { "code": 500, "message": "Internal server error" } };
        res.status(500).json(reply)
    }
}

const updateStudent = async (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    try {
        const student = {};
        for (const key in req.body) {
            student[String(key)] = req.body[key];
        }
        // console.log(student);
        const re = await updateStudentInDB(student.prn, student);
        console.log(re);
        var reply = { "success": true, "Message": "Student data updated successfully", "data": student };
        res.status(200).json(reply)
    } catch (error) {
        console.log(error);
        var reply = { "error": { "code": 500, "message": "Internal server error" } };
        res.status(500).json(reply)
    }
}
const deleteStudent = async (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    try {
        const {prn,studentToDelete} = req.body;
        console.log(req.body);
        console.log("\n\nPRN : ",prn,"\nStudent To Delete : ",studentToDelete);
        const re = await deleteStudentFromDB(prn);
        var reply = { "success": true, "message": "Student data deleted successfully"};
        res.status(200).json(reply)
    } catch (error) {
        console.log(error);
        var reply = { "error": { "code": 500, "message": "Internal server error" } };
        res.status(500).json(reply)
    }
}

const getStudentDashboard = async (req, res) => {
   /* try
    {
        res.setHeader('Content-Type', 'application/json');
        const { prn } = req.params;
        //const prn = req.params.prn;

        console.log("PRN: ",prn);

        const studentData = await getUserFromDB("prn", prn);
        passedEmail = studentData.email;
        console.log("Student data: ", passedEmail);

        console.log("Before get student");
        //const student = await getStudentFromDB(prn);
        const studentInfo = await getStudentFromDB(prn);
        console.log("After get student : ", student);

        const projects = await getProjectsOfStudentFromDB(passedEmail);
        console.log("After get projects : ", projects);

        const certficates = await getCertificatesOfStudentFromDB(passedEmail);
        console.log("After get certificate : ", certficates);

        const events = await getEventOfStudentFromDB(passedEmail);
        console.log("After get events : ", events);


        const dashboardRes = {
            "StudentData" : student,
            "StudentProjectData" : projects,
            "StudentCertificateData" : certficates,
            "StudentEvents" : events
        }

        const successRes = {
            "success": true,
            "message": "Student Dashboard data",
            "data": dashboardRes
        };

        return res.status(200).json(successRes);
    }
    catch(error){
        console.log(error);
        var reply = { "error": { "code": 500, "message": "Internal server error" } };
        res.status(500).json(reply)
    }*/







    res.setHeader('Content-Type', 'application/json');
    try {
        const { prn } = req.params;
        const studentInfo = await getStudentFromDB(prn);
        if (!studentInfo) {
            var reply = { "error": { "code": 404, "message": "Student resource not found" } }
            return res.status(404).json(reply);
        }
        console.log("StudentInfo : ", studentInfo);

        const studentData = await getUserFromDB("prn", prn);
        passedEmail = studentData.email;
        console.log("Student data: ", passedEmail);

        const projects = await getProjectsOfStudentFromDB(passedEmail);
        console.log("After get projects : ", projects);

        const certficates = await getCertificatesOfStudentFromDB(passedEmail);
        console.log("After get certificate : ", certficates);

        const events = await getEventOfStudentFromDB(passedEmail);
        console.log("After get events : ", events);

        const codechefPlatformid = "O2igF0mEk4cmK782b9XM";
        const leetcodePlatformid = "TqOvhnwzpeFKezruDyxx";
        const geeksforgeeksPlatformid = "xyeM4hlq5vPDW0J00z8I";

        /*
        const codechefplatformprogressid = await getPlatformProgressIDFromDB(codechefPlatformid, passedEmail);
        const leetcodeplatformprogressid = await getPlatformProgressIDFromDB(leetcodePlatformid, passedEmail);
        const geeksforgeeksplatformprogressid = await getPlatformProgressIDFromDB(geeksforgeeksPlatformid, passedEmail);
        */

        const platformProgress = await getAllPlatformProgressesOfStudentFromDB(passedEmail);
        //console.log("After get platformProgress : ", platformProgress);

        const dashboardRes = {
            "StudentData" : studentInfo,
            "StudentProjectData" : projects,
            "StudentCertificateData" : certficates,
            "StudentEvents" : events,
            "PlatformProgressData" : platformProgress
        }

        const successRes = {
            "success": true,
            "message": "Student Dashboard data",
            "data": dashboardRes
        };

        return res.status(200).json({ "success": true, "data": successRes });
    } catch (error) {
        console.log(error);
        if(error.code === "permission-denied"){
            var reply = { "error": { "code": 403, "message": "Access Denied !" } }
            return res.status(500).json(reply);
        }
        var reply = { "error": { "code": 500, "message": "Internal server error" } }
        return res.status(500).json(reply);
    }
}

module.exports = { getAllStudents, getStudent, addStudent, updateStudent, deleteStudent, getStudentDashboard}
