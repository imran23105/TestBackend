const express = require("express");
const {registerStudentForEvent,getEventRegistrations} = require("../controller/registrationController.js");
const router = express.Router();

router.post("/", registerStudentForEvent);
router.get("/:eventId", getEventRegistrations);

module.exports = router;
