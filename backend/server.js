// // const express = require("express");
// // const bodyParser = require("body-parser");
// // const dotenv = require("dotenv");
// // const connectDB = require("./config/db");

// // dotenv.config();
// // connectDB();

// // const app = express();
// // app.use(bodyParser.json());

// // // Routes
// // app.use("/api/events", require("./router/eventRoutes"));
// // app.use("/api/registrations", require("./router/registrationRoutes"));
// // app.use("/api/students", require("./controller/studentController")); 
// // const PORT = process.env.PORT || 6000;

// // app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


// const express = require("express");
// const bodyParser = require("body-parser");
// const dotenv = require("dotenv");
// const connectDB = require("./config/db");

// dotenv.config();
// connectDB();

// const app = express();
// app.use(bodyParser.json());

// // Routes
// app.use("/api/events", require("./router/eventRoutes"));
// app.use("/api/registrations", require("./router/registrationRoutes"));
// app.use("/api/students", require("./router/studentRoutes"));



// const PORT = process.env.PORT || 6000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


const express = require("express");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();
app.use(bodyParser.json());

// Routes
app.use("/api/events", require("./router/eventRoutes"));
app.use("/api/registrations", require("./router/registrationRoutes"));
app.use("/api/students", require("./router/studentRoutes"));

const PORT = process.env.PORT || 6000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
