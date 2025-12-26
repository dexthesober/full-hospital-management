import mongoose from "mongoose";


// ye file database ko connect karne ke iye ki gayi hai

export const dbConnection = () => {
  mongoose
    .connect(process.env.MONGO_URI, {
      dbName: "MERN_STACK_HOSPITAL_MANAGEMENT_SYSTEM",
    })
    .then(() => {
      console.log("Connected to database!");
    })
    .catch((err) => {
      console.log("Some error occured while connecting to database:", err);
    });
};

// 2nd step =====  dbconnection namm ke function bna ke usmein  mongoose.connect ka use kiya hai jo ki hamne pehle bhe kiya tha and then humne .then lagya hai kyuki ye hame ek promise return karta hai  jisme hamne apna console ka use kiya hai