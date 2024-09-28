const express = require("express");
const {getAllStudents,getStudent,addStudent, updateStudent, deleteStudent, getStudentDashboard} = require("../controllers/studentController");

const {extractToken} = require("../auth/authMiddleware");
const router = express.Router();

router.get("/:prn/profile", extractToken, getStudentDashboard);
router.get("/:prn",extractToken,getStudent);
router.get("/",extractToken,getAllStudents);

router.post("/add",extractToken,addStudent)
router.post("/update",extractToken,updateStudent)
router.post("/delete",extractToken,deleteStudent);

module.exports = router;