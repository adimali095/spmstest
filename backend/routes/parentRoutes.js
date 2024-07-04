const express = require("express");
const {getAllParents,getParent, addParent, updateParent} = require("../controllers/parentController")
const router = express.Router();

router.get("/",getAllParents);
router.get("/:parentphone",getParent);

router.post("/addparent",addParent);
router.post("/updateparent",updateParent);

module.exports = router;