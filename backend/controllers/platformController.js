const { addPlatformToDB, updatePlatformInDB, deletePlatformFromDB, getAllPlatformsFromDB, getPlatformIDFromDB, getSpecificPlatformFromDB, deletePlatformFieldFromArrayInDB, deletePlatformFielFromDB} = require('../models/platformModel');
const { getAuth } = require('firebase/auth');

const addPlatform = async (req, res) => {
    try {
        const platform = {};
        for (const key in req.body) {
            platform[String(key)] = req.body[key];
        }

        if(!platform.platformname || !platform.mentoremail || !platform.platformfields){
            const reply = { "error": { "code": 401, "message": "Manadatory to provide platformname, mentoremail and platformfields." } }
            return res.status(401).json(reply);
        }
        if((await getPlatformIDFromDB(platform.platformname) ) )
        {
            const reply = { "error": { "code": 401, "message": "Platform already exists!" } }
            return res.status(401).json(reply);
        }
       
        const result = await addPlatformToDB(platform);
        const successRes = {
            success: true,
            message: "Platform Added Successfully!",
            data: platform
        };
        if(!result)
            return res.status(401).send("Error while adding platform to database");
        return res.status(200).json(successRes);
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Error!",
            details: error.message
        });
    }
};

const updatePlatform = async (req, res) => {
    try {
        const platform = {};
        for (const key in req.body) {
            platform[String(key)] = req.body[key];
        }

        //const platformid = await getPlatformIDFromDB(platform.platformname);
        if(!platform.platformid){
            const reply = { "error": { "code": 401, "message": "platformid not provided!" } };
            return res.status(401).json(reply);
        }

        const result = await updatePlatformInDB(platform.platformid, platform);
        const successRes = {
            success: true,
            message: "Platform updated Successfully!",
            data: platform
        };
        return res.status(200).json(successRes);
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Error!",
            details: error.message
        });
    }
};

const deletePlatform = async(req, res) => {
    try {
        const { platformid } = req.body;
        //const platformid = await getPlatformIDFromDB(platformname);
        if(!platformid){
            const reply = { "error": { "code": 401, "message": "platformid not provided!" } };
            return res.status(401).json(reply);
        }

        const result = await deletePlatformFromDB(platformid);
        const successRes = {
            success: true,
            message: "Platform deleted Successfully!",
        };

        return res.status(200).json(successRes);
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Error while deleting record.",
            details: error.message
        });
    }
};

const getAllPlatforms = async(req, res) => {
    try {       
        const result = await getAllPlatformsFromDB();
        const successRes = {
            success: true,
            message: "All platforms got Successfully!",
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

const getPlatform = async ( req, res ) => {
    try{
        const {platformid} = req.body; 
      //const platformid = await getPlatformIDFromDB(platformname);
        if(!platformid){
            const reply = { "error": { "code": 401, "message": "platformid not provided!" } };
            return res.status(401).json(reply);
        }
        const result = await getSpecificPlatformFromDB(platformid);
        const successRes = {
            success: true,
            message: "All platforms got Successfully!",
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
};

const getPlatformID = async (req,res)=>{
    const {platformname} = req.body;
    if(!platformname){
        const reply = { "error": { "code": 401, "message": "platform Name not provided" } }
        return res.status(401).json(reply);
    }
    try{
        const platformobj = await getPlatformIDFromDB(platformname);
        if(!platformobj){
            const reply = { "error": { "code": 404, "message": "Platform does not exist!" } }
            return res.status(401).json(reply);            
        }
        const successRes = {
            success: true,
            message: "Platform exists in database!",
            data : platformobj
        };
        return res.status(200).json(successRes);
    }
    catch(error){
        console.log(error.message);
        const reply = { "error": { "code": 500, "message": "Internal Server Error" } }
        return res.status(500).json(reply);
    }
}


const deletePlatformFieldFromArray = async (req, res) => {
    try{
        const {platformid, fieldname} = req.body; 
        //const platformid = await getPlatformIDFromDB(platformname);
        //console.log(platformid);
        if(!platformid || !fieldname){
            const reply = { "error": { "code": 401, "message": "Platfomid and Fieldname of platformfields array is not provided." } }
            return res.status(401).json(reply);
        }

        const result = await deletePlatformFieldFromArrayInDB(platformid, fieldname);
        const successRes = {
            success: true,
            message: "Platform field deleted Successfully!",
            Data: result
        };
        return res.status(200).json(successRes);
    }
    catch(error){
        console.error(error);
        return res.status(500).json({
            error: "Error!",
            details: error.message
        });
    }
};

const deletePlatformField = async (req, res) => {
    try{
        const {platformid, fieldname} = req.body; 
        // const platformid = await getPlatformIDFromDB(platformname);
        if(!platformid || !fieldname){
            const reply = { "error": { "code": 401, "message": "Platfomid and Fieldname not provided." } }
            return res.status(401).json(reply);
        }
        console.log(platformid);
        const result = await deletePlatformFielFromDB(platformid, fieldname);
        const successRes = {
            success: true,
            message: "Platform field deleted Successfully!",
            Data: result
        };
        return res.status(200).json(successRes);
    }
    catch(error){
        console.error(error);
        return res.status(500).json({
            error: "Error while deleting platfrom field.",
            details: error.message
        });
    }
};


module.exports = { addPlatform, getAllPlatforms, updatePlatform, deletePlatform, getPlatform, deletePlatformFieldFromArray, deletePlatformField, getPlatformID};
