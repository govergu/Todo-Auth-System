const express = require("express");
const dotenv = require("dotenv");
dotenv.config();

const morgan = require("morgan");
const connectToDB = require("./config/db");
connectToDB();

const authRoutes = require("./routes/auth.routes");
const todoRoutes = require("./routes/todo.routes");

const app = express();
app.use(morgan("dev"));
app.use(express.json());
app.use("/app", authRoutes);
app.use("/app/todo", todoRoutes);

const port = process.env.PORT || 8080;
app.listen(port);
