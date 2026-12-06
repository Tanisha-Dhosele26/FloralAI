require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const app = express();
const errorHandler = require("./middleware/errorHandler");
const { startReminderScheduler } = require("./services/reminderScheduler");
const allowedOrigins = [
  "http://localhost:5173",
  "https://floral-ai-ten.vercel.app"
];



const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

 main
connectDB();
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);

      startReminderScheduler();
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();


app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    optionsSuccessStatus: 204,
  }),
);

app.use(express.json());

const authRoutes = require("./routes/authRoutes");
const flowerRoutes = require("./routes/flowerRoutes");
const messageRoutes = require("./routes/messageRoutes");
const bouquetRoutes = require("./routes/bouquetRoutes");
const reminderRoutes = require("./routes/reminderRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/flowers", flowerRoutes);
app.use("/api/message", messageRoutes);
app.use("/api/bouquets", bouquetRoutes);

app.use(errorHandler);
app.use('/api/saved-items', require('./routes/savedItemRoutes'));

app.use(errorHandler);


app.get('/', (req, res) => {
  res.send('Welcome to FloralAI Backend!');

app.use("/api/reminders", reminderRoutes);
app.use(errorHandler);

app.get("/", (req, res) => {
  res.send("Welcome to FloralAI Backend!");

});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
