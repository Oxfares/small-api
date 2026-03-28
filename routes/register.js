import { Router } from "express";
import path from "node:path";
import pool from "../database/db.js";
import bcrypt from "bcrypt"

const router = Router();

router.get("/", (req, res) => {
	// This now works because 'path' is imported
	res.sendFile(path.join(process.cwd(), "app", "register.html"));
});

router.post("/", async (req, res, next) => {
	try {
		const { username, password } = req.body;
		const hashedPassword = await bcrypt.hash(password,10)
		// Fixed the extra ')' here too just in case!
		await pool.execute(
			"INSERT INTO users (username, password) VALUES (?, ?)",
			[username, hashedPassword],
		);
		res.send("User registered!");
	} catch (err) {
		next(err);
	}
});

export default router;
