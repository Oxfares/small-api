//server.js
import express from "express";
import users from "./routes/users.js";
import logger from "./middleware/logger.js";
import signUp from "./routes/register.js";
import loginRouter from "./routes/login.js";
import "dotenv/config";


const app = express();
const port = process.env.port ;

// Body Parser Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//middleware
app.use(logger);


//routes
app.use("/login", loginRouter);
app.use("/signUp", signUp);

app.use("/api/users", users);

app.listen(port, () => console.log(`server is listining from port ${port}`));
