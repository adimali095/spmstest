const {addPlatformProgressToDB, updatePlatformProgressInDB, deletePlatformProgressFromDB, getAllPlatformProgressesFromDB, getPlatformProgressFromDB } = require('../models/platformProgressModel');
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
       
        const result = await updatePlatformProgressInDB(platformProgress);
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
        const { platformname, studentemail } = req.body;
        // console.log(typeof(platformid));
        const result = await deletePlatformProgressFromDB(platformname, studentemail);
        console.log(result);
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
        const result = await getPlatformProgressFromDB(req.body.platformname, req.body.studentemail);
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
module.exports = {addPlatformProgress, updatePlatformProgress, deletePlatformProgress, getAllPlatformProgresses, getPlatformProgress};
