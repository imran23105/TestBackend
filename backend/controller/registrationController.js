const Registration = require("../model/registration.js");
const studentModel = require("../model/student.js");
const eventModel = require("../model/event.js");
const nodemailer = require("nodemailer");
require("dotenv").config(); 


const registerStudentForEvent = async (req, res) => {
  try {
    const { studentId, eventId } = req.body;


    const student = await studentModel.findById(studentId);
    const event = await eventModel.findById(eventId);

    if (!student || !event) {
      return res.status(404).json({ message: "Student or Event not found" });
    }


    const registration = new Registration({ student: studentId, event: eventId });
    await registration.save();

    let transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS, 
      },
    });

    let mailOptions = {
      from: `"Event Management" <${process.env.EMAIL_USER}>`,
      to: student.email,
      subject: `Registration Confirmed for ${event.title}`,
      text: `you successfully registerd`,
                };

    await transporter.sendMail(mailOptions);

    res.status(201).json({
      message: "Student Registered & Email Sent",
      registration,
    });
  } catch (err) {
    console.error("Error in registration me hai:", err);
    res.status(500).json({ message: err.message });
  }
};

const getEventRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find({ event: req.params.eventId })
      .populate("student", "name email")
      .populate("event", "title date venue");

    res.json(registrations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { registerStudentForEvent, getEventRegistrations };

