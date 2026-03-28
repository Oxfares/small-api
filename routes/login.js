//Login.js
import express from "express";
const router = express.Router();
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import path from "node:path";
import db from "../database/db.js";

// GET: Show the login page
router.get("/", (req, res) => {
	res.sendFile(path.join(process.cwd(), "app", "login.html"));
});

router.post("/", async (req, res) => {
	// 1. Added async here
	const { username, password } = req.body;

	try {
		// 2. Use await instead of a callback
		const [results] = await db.query(
			"SELECT * FROM users WHERE username = ?",
			[username],
		);

		if (results.length === 0) {
			return res.status(400).send("User not found");
		}

		const user = results[0];

		// 3. Compare passwords
		const match = await bcrypt.compare(password, user.password);
		if (!match) {
			return res.status(400).send("Wrong password");
		}

		// 4. Generate Token
		if (!process.env.jwt_secret) {
			console.error("JWT Secret missing in .env");
			return res.status(500).send("Server configuration error");
		}

		const token = jwt.sign({ id: user.id }, process.env.jwt_secret, {
			expiresIn: "1h",
		});

		// 5. Success!
		return res.json({ token });
	} catch (error) {
		console.error("Login Error:", error);
		return res.status(500).send("Server error: " + error.message);
	}
});
export default router;
// // export default router;

// import express from "express";
// const router = express.Router();

// router.post("/", (req, res) => {
// 	console.log("POST HIT");
// 	res.send("POST WORKS");
// });

// export default router;