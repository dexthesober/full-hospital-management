import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import cloudinary from "cloudinary";

cloudinary.v2.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

// 11 MEIN CLOUDINARY KO CONFIG KARYA HAI WE LL CHECK IT LATER
// 12 THE KE LIYE MODEL MEIN MESSAGESCHEMA BANAYA HAI

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`Server listening at port ${PORT}`);
});

// ist step   === sbase pehle server banaya use ek port pe listen kara diya  phir .config file baniyi or hamari jitni bhe keys hoti hai unhe usme sytore kara liya ad then mongo db se connection establish kar liya
