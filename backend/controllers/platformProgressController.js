const { getPlatformProgressIDFromDB, addPlatformProgressToDB, updatePlatformProgressInDB, deletePlatformProgressFromDB, getAllPlatformProgressesFromDB, getPlatformProgressFromDB } = require('../models/platformProgressModel');
const { getAuth } = require('firebase/auth');

const addPlatformProgress = async (req, res) => {
    try {
        const platformProgress = {};
        //req.body = platformid, studentemail, platformprogress
        for (const key in req.body) {
            platformProgress[String(key)] = req.body[key];
        }
       
        const result = await addPlatformProgressToDB(platformProgress);
        const successRes = {
            success: true,
            message: "Platform Progress Added Successfully!",
            data: platformProgress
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

const updatePlatformProgress = async (req, res) => {
    try {
        const platformProgress = {};
        //req.body = platformid, studentemail, platformprogress(multiple fields like rank, noOfQuestionsSolved, stars)
        for (const key in req.body) {
            platformProgress[String(key)] = req.body[key];
        }
       
        console.log(platformProgress.platformprogressid);
        const result = await updatePlatformProgressInDB(platformProgress.platformprogressid, platformProgress);
        const successRes = {
            success: true,
            message: "Platform Progress Updated Successfully!",
            data: platformProgress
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

const deletePlatformProgress = async(req, res) => {
    try {
        const { platformprogressid } = req.body;
        console.log(platformprogressid);
        const result = await deletePlatformProgressFromDB(platformprogressid);
       // console.log(result);
        const successRes = {
            success: result,
            message: "Platform Progress deleted Successfully!",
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

const getAllPlatformProgresses = async(req, res) => {
    try {       
        const result = await getAllPlatformProgressesFromDB();
        const successRes = {
            success: true,
            message: "All platforms Progresses got Successfully!",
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
}

const getPlatformProgress = async(req, res) => {
    try {       
        const result = await getPlatformProgressFromDB(req.body.platformid, req.body.studentemail);
        const successRes = {
            success: true,
            message: "Platforms Progress got Successfully!",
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
}

const getPlatformProgressID = async (req,res)=>{
    const {platformid, studentemail} = req.body;
    if(!platformid){
        const reply = { "error": { "code": 401, "message": "platform id and studentemail not provided" } }
        return res.status(401).json(reply);
    }
    try{
        const platformprogressobj = await getPlatformProgressIDFromDB(platformid, studentemail);
        if(!platformprogressobj){
            const reply = { "error": { "code": 404, "message": "Platform Progress does not exist!" } }
            return res.status(401).json(reply);            
        }
        const successRes = {
            success: true,
            message: "Platform Progress exists in database!",
            data : platformprogressobj
        };
        return res.status(200).json(successRes);
    }
    catch(error){
        console.log(error.message);
        const reply = { "error": { "code": 500, "message": "Internal Server Error" } }
        return res.status(500).json(reply);
    }
}

module.exports = {addPlatformProgress, updatePlatformProgress, deletePlatformProgress, getAllPlatformProgresses, getPlatformProgress, getPlatformProgressID};
