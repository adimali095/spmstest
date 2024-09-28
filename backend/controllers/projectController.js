const { getProjectIDFromDB, addProjectToDB, updateProjectInDB, deleteProjectFromDB, getAllProjectsFromDB, getProjectsOfStudentFromDB, getSpecificProjectFromDB } = require('../models/projectModel');
const { getAuth } = require('firebase/auth');

const addProject = async (req, res) => {
    try {
        const project = {};
        for (const key in req.body) {
            project[String(key)] = req.body[key];
        }

        if(!project.projectname || !project.studentemail ){
            const reply = { "error": { "code": 401, "message": "Mandatory to provide projectname, studentemail" } };
            return res.status(401).json(reply);
        }
       
        const result = await addProjectToDB(project);
        const successRes = {
            success: true,
            message: "Project Added Successfully!",
            data: project
        };
        return res.status(200).json(successRes);
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Error while adding project.",
            details: error.message
        });
    }
};

const updateProject = async (req, res) => {
    try {
        const project = {};
        for (const key in req.body) {
            project[key] = req.body[key];
        }
        // console.log(project.projectid);
        // if(!project.projectid){
        //     const reply = { "error": { "code": 401, "message": "projectid not provided" } };
        //     return res.status(401).json(reply);
        // }

        const result = await updateProjectInDB(project.projectid, project);
        const successRes = {
            success: true,
            message: "Project updated Successfully!",
            // data: project
        };
        return res.status(200).json(successRes);
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Error while updating project!",
            details: error.message
        });
    }
};

const deleteProject = async(req, res) => {
    try {
        const { projectid } = req.body;
        if(!projectid){
            const reply = { "error": { "code": 401, "message": "projectid not provided" } };
            return res.status(401).json(reply);
        }
        //console.log(typeof(projectid));
        const result = await deleteProjectFromDB(projectid);
        const successRes = {
            success: true,
            message: "Prpject deleted Successfully!",
        };
        return res.status(200).json(successRes);
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Error while deleting project.",
            details: error.message
        });
    }
};

const getAllProjects = async(req, res) => {
    try {       
        const result = await getAllProjectsFromDB();
        const successRes = {
            success: true,
            message: "All projects got Successfully!",
            Data: result
        };
        return res.status(200).json(successRes);
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Error!",
            details: error.message
        });
    }
}

const getProjectsOfStudent = async(req, res) => {
    try {
        const { studentemail } = req.body; 
        if(!studentemail){
            const reply = { "error": { "code": 401, "message": "studentemail not provided" } }
            return res.status(401).json(reply);
        }
        const result = await getProjectsOfStudentFromDB(studentemail);
        const successRes = {
            success: true,
            message: "project got Successfully!",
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

const getSpecificProject = async ( req, res ) => {
    try{
        const {projectid} = req.body; 
        //const platformid = await getPlatformIDFromDB(platformname);
        if(!projectid){
            const reply = { "error": { "code": 401, "message": "projectid not provided." } };
            return res.status(401).json(reply);
        }
        const result = await getSpecificProjectFromDB(projectid);
        const successRes = {
            success: true,
            message: "Project got Successfully!",
            Data: result
        };
        return res.status(200).json(successRes);
    }
    catch(error){
        console.error(error);
        return res.status(500).json({
            error: "Error while getting project.",
            details: error.message
        });
    }
};

const getProjectID = async (req,res)=>{
    const {projectname, studentemail} = req.body;
    if(!projectname || !studentemail){
        const reply = { "error": { "code": 401, "message": "Project Name, Student Email not provided" } }
        return res.status(401).json(reply);
    }
    try{
        const projectObj = await getProjectIDFromDB(studentemail,projectname);
        if(!projectObj){
            const reply = { "error": { "code": 404, "message": "Project does not exist!" } }
            return res.status(401).json(reply);            
        }
        const successRes = {
            success: true,
            message: "Project exists in database!",
            //data: { certificateid : certficateobj.certificateid }
            data : projectObj
        };
        return res.status(200).json(successRes);
    }
    catch(error){
        console.log(error.message);
        const reply = { "error": { "code": 500, "message": "Internal Server Error" } }
        return res.status(500).json(reply);
    }
    
}


module.exports = { addProject, getAllProjects, getProjectsOfStudent, updateProject, deleteProject, getProjectID, getSpecificProject};
