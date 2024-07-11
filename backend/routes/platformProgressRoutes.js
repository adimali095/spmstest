const express = require("express");
const { addPlatformProgress, updatePlatformProgress, deletePlatformProgress, getAllPlatformProgresses, getPlatformProgress } = require("../controllers/platformProgressController");
const {extractToken} = require("../auth/authMiddleware");
const router = express.Router();

router.post("/add",extractToken, addPlatformProgress);
router.post("/update",extractToken, updatePlatformProgress);
router.post("/delete",extractToken, deletePlatformProgress);
router.get("/",extractToken, getAllPlatformProgresses);
router.get("/get",extractToken, getPlatformProgress);

module.exports = router;