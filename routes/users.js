import express from "express";
import {
	getUser,
	getUsers,
	deleteUser,
	updateUser,
	newUser,
} from "../controllers/usersControle.js";
const router = express.Router();
import auth from "../middleware/auth.js";



// get all users

router.get("/", getUsers);

// get a user
router.get("/:id", getUser);

// update user
router.put("/:id", updateUser);

// add new user
router.post("/", newUser);

// delete user
router.delete("/:id", deleteUser);
export default router;
