const express = require("express");
const {getAllMentors,getMentor,getMentorMentees,addMentor, updateMentor,deleteMentor} = require("../controllers/mentorController");
const {extractToken} = require("../auth/authMiddleware");
const router = express.Router();

router.get("/",extractToken,getAllMentors);
router.get("/:MentorID",extractToken, getMentor);
router.get("/:MentorID/mentees",extractToken, getMentorMentees);

router.post("/add",extractToken,addMentor);
router.post("/update",extractToken,updateMentor);
router.post("/delete",extractToken,deleteMentor);
module.exports = router;