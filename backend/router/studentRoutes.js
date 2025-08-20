const express = require("express");
const {createStudent,getStudents } =require("../controller/studentController.js");
const router = express.Router();

router.post("/", createStudent);
router.get("/", getStudents);

module.exports = router;
