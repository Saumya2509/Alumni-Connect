import express from 'express';
import cors from 'cors';
import nodemailer from "nodemailer";

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

// Dummy login route
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  // Log the incoming login attempt
  console.log(`Received login attempt for email: ${email}`);

  if (email && password) {
    console.log(`Login successful for email: ${email}`); // Log success
    return res.json({ success: true });
  } else {
    console.log(`Login failed for email: ${email} - Missing credentials.`); // Log failure
    res.status(401).json({ success: false, message: "Invalid credentials" });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

// server.js


// let currentOTP = {};

// // 🔐 OTP Endpoint
// app.post("/send-otp", async (req, res) => {
//   const { email } = req.body;
//   const otp = Math.floor(100000 + Math.random() * 900000);
//   currentOTP[email] = otp;

//   let transporter = nodemailer.createTransport({
//     service: "gmail",
//     auth: {
//       user: "your-email@gmail.com",        // ✅ Replace with your Gmail
//       pass: "your-app-password",           // ✅ Use Gmail App Password
//     },
//   });

//   let mailOptions = {
//     from: "your-email@gmail.com",
//     to: email,
//     subject: "Your OTP for Password Reset",
//     text: `Your OTP is: ${otp}`,
//   };

//   try {
//     await transporter.sendMail(mailOptions);
//     res.json({ success: true, message: "OTP sent" });
//   } catch (error) {
//     console.error("Error sending OTP:", error);
//     res.status(500).json({ success: false, message: "Failed to send OTP" });
//   }
// });

// // 🔐 Login Endpoint
// app.post("/api/login", (req, res) => {
//   const { email, password } = req.body;

//   console.log(`Received login attempt for email: ${email}`);

//   if (email && password) {
//     console.log(`Login successful for email: ${email}`);
//     return res.json({ success: true });
//   } else {
//     console.log(`Login failed for email: ${email} - Missing credentials.`);
//     res.status(401).json({ success: false, message: "Invalid credentials" });
//   }
// });

// // ✅ Start the server
// app.listen(PORT, () => {
//   console.log(`Server running at http://localhost:${PORT}`);
// });


