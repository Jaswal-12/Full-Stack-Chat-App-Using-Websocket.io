import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import dbConnect from "./db/dbConnect.js";
import authRouter from "./routes/authUser.js";
import messageRoute from "./routes/messageRoute.js";
import userRoute from "./routes/userRoute.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/auth", authRouter);
app.use("/api/message", messageRoute);
app.use("/api/user", userRoute);

app.get("/", (req, res) => {
  res.send("Backend is working");
});

dbConnect()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.log(err);
  });