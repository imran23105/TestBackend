const express = require("express");
const { createEvent, getEvents, updateEvent, deleteEvent } = require("../controller/eventController.js");
const router = express.Router();

router.post("/", createEvent);
router.get("/", getEvents);
router.put("/:id", updateEvent);
router.delete("/:id", deleteEvent);

module.exports = router;
