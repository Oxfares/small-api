import express from "express";
import users from "./routes/users.js";
import logger from "./middleware/logger.js";
import db from "./database/db.js"

const app = express();
const port = 8080 || 8000;

// Body Parser Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//middleware
app.use(logger);

//routes
app.use("/api/users", users);

app.listen(port, () => console.log(`server is listining from port ${port}`));
