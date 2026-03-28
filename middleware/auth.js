//auth.js
import jwt from "jsonwebtoken";

const auth = (req, res, next) => {
	const authHeader = req.headers["authorization"];
	// Check if header exists before trying to split it
	const token = authHeader && authHeader.split(" ")[1];

	if (!token) {
		return res
			.status(401)
			.json({ message: "Access denied: No token provided" });
	}

	// Use the callback version - it's cleaner for middleware
	jwt.verify(token, process.env.jwt_secret, (err, user) => {
		if (err) {
			return res
				.status(403)
				.json({ message: "Invalid or expired token" });
		}

		// Attach the user data (from the token payload) to the request object
		req.user = user;
		next(); // Move to the next function (your route logic)
	});
};

export default auth;
