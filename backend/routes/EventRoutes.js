const express = require("express");
const {getSpecificEvent, addEvent, getAllEvents, updateEvent, deleteEvent, getEventOfStudent, getEventIDOfStudent} = require("../controllers/eventController");
const {extractToken} = require("../auth/authMiddleware");
const router = express.Router();

router.get("/",extractToken, getAllEvents);
router.get("/get",extractToken, getEventOfStudent);
router.get("/getspecific",extractToken, getSpecificEvent);
router.post("/add",extractToken, addEvent);
router.post("/update",extractToken, updateEvent);
router.post("/delete",extractToken, deleteEvent);
router.post("/getid",extractToken, getEventIDOfStudent);

module.exports = router;