import { catchAsyncErrors } from "../middlewares/catchAsyncErrors.js";
import ErrorHandler from "../middlewares/error.js";
import { Message } from "../models/messageSchema.js";

// 14 MEIN BASICALLY HUM CONTROLER KO ISLIYE CRETE KARTE HAI TAKI HAMARE MODEL PAR CONTROLL KAR SAKE
export const sendMessage = catchAsyncErrors(async (req, res, next) => {
  const { firstName, lastName, email, phone, message } = req.body;
// REQUEST.BODY MEIN SE IN 5 CHIZO KO GET KARA LIYA DECONSTRUCT KARKE

  if (!firstName || !lastName || !email || !phone || !message) {
    return next(new ErrorHandler("Please Fill Full Form!", 400));

    // ISMEIN HAMNE ek CUSTOM middleware ErrorHandler ka use kiya hai to avoid lengthy code 
    // FIR IF CONDITION LAGA KE CONDITION MEIN DALA HAI KE AGAR IN PANCHO MEIN SE KOI EK BHE NAHI HAI HAI YE CONSOLE KAR DE


  }
  await Message.create({ firstName, lastName, email, phone, message });
  res.status(200).json({
    success: true,
    message: "Message Sent!",
  });

  // OR AGAR SAARE FIELD MAOJOOD HAI TO MESSAGE.CREATE KA USE KARKE EK DATA KO CRETE KARWA DIYA MONGO DB MEIN
});

// 15 step mein we will move to router and create a file messagerouter

export const getAllMessages = catchAsyncErrors(async (req, res, next) => {
  const messages = await Message.find();
  res.status(200).json({
    success: true,
    messages,
  });
});
