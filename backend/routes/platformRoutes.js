const express = require("express");
const {addPlatform, getAllPlatforms, updatePlatform, deletePlatform, getPlatform, getPlatformID, deletePlatformFieldFromArray, deletePlatformField } = require("../controllers/platformController");
const {extractToken} = require("../auth/authMiddleware");
const { deletePlatformFromDB } = require( "../models/platformModel" );
const router = express.Router();

router.get("/",extractToken, getAllPlatforms);
router.get("/get",extractToken, getPlatform);
router.post("/add",extractToken, addPlatform);
router.post("/update",extractToken, updatePlatform);
router.post("/delete",extractToken, deletePlatform);
router.post("/deletefieldfromarray",extractToken, deletePlatformFieldFromArray);
router.post("/deletefield",extractToken, deletePlatformField);
router.post("/getid",extractToken, getPlatformID);

module.exports = router;