
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

const bouquetRoutes = require("./routes/bouquetRoutes");
const errorHandler = require("./middleware/errorHandler");

const allowedOrigins = [
  "http://localhost:5173",
  "https://floral-ai-ten.vercel.app"
];


const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

 main
connectDB();

app.use(
  cors({
    origin: function (origin, callback) {
      console.log("Origin:", origin);

      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        console.error("Blocked CORS origin:", origin);
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

app.use(express.json());

const authRoutes = require("./routes/authRoutes");
const flowerRoutes = require("./routes/flowerRoutes");
const messageRoutes = require("./routes/messageRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/flowers", flowerRoutes);
app.use("/api/message", messageRoutes);
app.use("/api/bouquets", bouquetRoutes);
app.use(errorHandler);
app.use('/api/saved-items', require('./routes/savedItemRoutes'));

app.use(errorHandler);


app.get('/', (req, res) => {
  res.send('Welcome to FloralAI Backend!');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
