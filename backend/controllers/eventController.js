const { addEventToDB, updateEventInDB, deleteEventFromDB, getAllEventsFromDB, getEventOfStudentFromDB, getEventIDOfStudentFromDB, getSpecificEventFromDB } = require('../models/eventModel');
const { getAuth } = require('firebase/auth');

const addEvent = async (req, res) => {
    try {
        const event = {};
        for (const key in req.body) {
            event[String(key)] = req.body[key];
        }
       
        if(!event.eventname || !event.studentemail || !event.mentoremail){
            const reply = { "error": { "code": 401, "message": "Event Name, Student Email not provided" } }
            return res.status(401).json(reply);
        }
        const result = await addEventToDB(event);
        const successRes = {
            success: true,
            message: "Event Added Successfully!",
            data: event
        };
        return res.status(200).json(successRes);
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Error while adding event.",
            details: error.message
        });
    }
};

const updateEvent = async (req, res) => {
    try {
        const event = {};
        for (const key in req.body) {
            event[String(key)] = req.body[key];
        }
        console.log(event.eventid);

        if(!event.eventid){
            const reply = { "error": { "code": 401, "message": "Event id not provided" } }
            return res.status(401).json(reply);
        }

        const result = await updateEventInDB(event.eventid, event);
        const successRes = {
            success: true,
            message: "Event updated Successfully!",
            // data: project
        };
        return res.status(200).json(successRes);
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Error while updating event.",
            details: error.message
        });
    }
};

const deleteEvent = async(req, res) => {
    try {
        const { eventid } = req.body;
        if(!eventid){
            const reply = { "error": { "code": 401, "message": "Event id not provided" } }
            return res.status(401).json(reply);
        }
        //console.log(typeof(eventid));
        const result = await deleteEventFromDB(eventid);
        const successRes = {
            success: true,
            message: "Event deleted Successfully!",
        };
        return res.status(200).json(successRes);
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Error while deleting event record.",
            details: error.message
        });
    }
};

const getAllEvents = async(req, res) => {
    try {       
        const result = await getAllEventsFromDB();
        const successRes = {
            success: true,
            message: "All events got Successfully!",
            Data: result
        };
        return res.status(200).json(successRes);
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Error while getting all events.",
            details: error.message
        });
    }
}

const getEventOfStudent = async(req, res) => {
    try {
        const { studentemail } = req.body;     
        if(!studentemail){
            const reply = { "error": { "code": 401, "message": "Student Email not provided" } }
            return res.status(401).json(reply);
        }  
        const result = await getEventOfStudentFromDB(studentemail);

        if (!result) {
            return res.status(500).json({
                error: "Error",
                details: "Error while getting events from database"
            });
        }
        //console.log(result);

        const successRes = {
            success: true,
            message: "Event got Successfully!",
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

const getEventIDOfStudent = async(req, res) => {
    const {eventname, studentemail} = req.body;
    if(!eventname || !studentemail){
        const reply = { "error": { "code": 401, "message": "Event Name and Student Email not provided" } }
        return res.status(401).json(reply);
    }
    try{
        const eventobj = await getEventIDOfStudentFromDB(eventname,studentemail);
        if(!eventobj){
            const reply = { "error": { "code": 404, "message": "Event does not exist!" } }
            return res.status(401).json(reply);            
        }
        const successRes = {
            success: true,
            message: "Event exists in database!",
            data : eventobj
        };
        return res.status(200).json(successRes);
    }
    catch(error){
        console.log(error.message);
        const reply = { "error": { "code": 500, "message": "Error while getting event id." } }
        return res.status(500).json(reply);
    }
    
};

const getSpecificEvent = async ( req, res ) => {
    try{
        const {eventid} = req.body; 
        //const platformid = await getPlatformIDFromDB(platformname);
        if(!eventid){
            const reply = { "error": { "code": 401, "message": "eventid not provided." } };
            return res.status(401).json(reply);
        }
        const result = await getSpecificEventFromDB(eventid);
        const successRes = {
            success: true,
            message: "Event got Successfully!",
            Data: result
        };
        return res.status(200).json(successRes);
    }
    catch(error){
        console.error(error);
        return res.status(500).json({
            error: "Error while getting event.",
            details: error.message
        });
    }
};

module.exports = { addEvent, getAllEvents, updateEvent, deleteEvent, getEventOfStudent, getEventIDOfStudent, getSpecificEvent};
