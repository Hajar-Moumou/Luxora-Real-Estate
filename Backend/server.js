// const express = require("express");
// const cors = require("cors");
// const mongoose = require("mongoose");


// require("dotenv").config();

// const app = express();
// const port = process.env.PORT || 5000;

// app.use(cors());
// app.use(express.json());

// const DB_uri = process.env.ATLAS_URI;
// moongoose.connect(DB_uri);
// const connection = moongoose.connection;
// connection.once("open", () => {
//   console.log("Mongo DB connection established sucessfully");
// });

// const AdminRouter = require("./routes/Admin");
// const ContactUsRouter = require("./routes/ContactUs");
// const AboutUsRouter = require("./routes/AboutUs");
// const TeamRouter = require("./routes/Team");
// const GalleryRouter = require("./routes/Gallery");
// const VideoRouter = require("./routes/Video");
// const MapsRouter = require("./routes/Maps");
// const RentPropertyDetailRouter = require("./routes/RentPropertyDetail");
// const SalePropertyDetailRouter = require("./routes/SalePropertyDetail");
// const SubmittedPropertyRequestsRouter = require("./routes/SubmittedPropertyRequests");


// app.use("/Admin", AdminRouter);
// app.use("/ContactUs", ContactUsRouter);
// app.use("/AboutUs", AboutUsRouter);
// app.use("/Team", TeamRouter);
// app.use("/Gallery", GalleryRouter);
// app.use("/Video", VideoRouter);
// app.use("/Maps", MapsRouter);
// app.use("/RentPropertyDetail", RentPropertyDetailRouter);
// app.use("/SalePropertyDetail", SalePropertyDetailRouter);
// app.use("/SubmittedPropertyRequests", SubmittedPropertyRequestsRouter);


// // app.listen(port, () => {
// //   console.log(`Server is running on port: ${port}`);
// // });


// const port = process.env.PORT || 5001;

// app.listen(port, () => {
//   console.log(`Server is running on port: ${port}`);
// });


const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Connexion à MongoDB
const DB_uri = process.env.ATLAS_URI;
mongoose.connect(DB_uri, { useNewUrlParser: true, useUnifiedTopology: true });

const connection = mongoose.connection;
connection.once("open", () => {
  console.log("MongoDB connection established successfully");
});

// Importation des routes
const AdminRouter = require("./routes/Admin");
const ContactUsRouter = require("./routes/ContactUs");
const AboutUsRouter = require("./routes/AboutUs");
const TeamRouter = require("./routes/Team");
const GalleryRouter = require("./routes/Gallery");
const VideoRouter = require("./routes/Video");
const MapsRouter = require("./routes/Maps");
const RentPropertyDetailRouter = require("./routes/RentPropertyDetail");
const SalePropertyDetailRouter = require("./routes/SalePropertyDetail");
const SubmittedPropertyRequestsRouter = require("./routes/SubmittedPropertyRequests");

// Utilisation des routes
app.use("/Admin", AdminRouter);
app.use("/ContactUs", ContactUsRouter);
app.use("/AboutUs", AboutUsRouter);
app.use("/Team", TeamRouter);
app.use("/Gallery", GalleryRouter);
app.use("/Video", VideoRouter);
app.use("/Maps", MapsRouter);
app.use("/RentPropertyDetail", RentPropertyDetailRouter);
app.use("/SalePropertyDetail", SalePropertyDetailRouter);
app.use("/SubmittedPropertyRequests", SubmittedPropertyRequestsRouter);

// Lancement du serveur
app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
