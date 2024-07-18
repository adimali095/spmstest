const express = require("express");
const {getProjectID, getSpecificProject, addProject, getAllProjects, getProjectsOfStudent, updateProject, deleteProject, getProjectId } = require("../controllers/projectController");
const {extractToken} = require("../auth/authMiddleware");
const router = express.Router();

router.get("/",extractToken, getAllProjects);
router.get("/get",extractToken, getProjectsOfStudent);
router.get("/getspecific",extractToken, getSpecificProject);
router.post("/getid",extractToken, getProjectID);
router.post("/add",extractToken, addProject);
router.post("/update",extractToken, updateProject);
router.post("/delete",extractToken, deleteProject);

module.exports = router;