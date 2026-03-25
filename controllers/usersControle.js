
import pool from "../database/db.js";

//get all users
// get /api/users
export const getUsers = async (req, res, next) => {
	try {
		const [users] = await pool.query("SELECT * FROM users");
		res.status(200).json(users);
	} catch (error) {
		next(error);
	}
};

// get single user
// get /api/users/:id

export const getUser = async (req, res, next) => {
	const id = parseInt(req.params.id);
	try {
		const [user] = await pool.query("SELECT * FROM users WHERE id = ?", [id]);
		res.status(200).json(user);
	} catch (error) {
		next(error);
	}
};

//add new user
// post /api/users

export const newUser = async (req, res, next) => {
	const username = req.body.username;
	try {
		if (!username) {
			const error = new Error(`you didnt include username`);
			error.status = 400;
			return next(error);
		}

		const [newuser] = await pool.query(
			" INSERT INTO users (username) VALUES (?)",
			[username],
		);
		const [users] = await pool.query("SELECT * FROM users");
		res.status(201).json([users]);
	} catch (error) {
		next(error);
	}
};

// modify a username
// put /api/users/:id

export const updateUser = async (req, res, next) => {
	const id = parseInt(req.params.id);
	const username = req.body.username;
	if (!username) {
		const error = new Error(`user with the id : ${id} doesn't exist`);
		error.status = 404;
		return next(error);
	}
	try {
		const [user] = await pool.query(
			"UPDATE users SET username = ? WHERE id = ?",
			[username, id],
		);
		const [users] = await pool.query("SELECT * FROM users");
		res.status(200).json(users);
	} catch (error) {
		next(error);
	}
};

// delete a user
// delete api/users/:id

export const deleteUser = async (req, res, next) => {
	const id = parseInt(req.params.id);
	try {
		const user = await pool.query("DELETE FROM users WHERE id = ?", [id]);
		const [users] = await pool.query("SELECT * FROM users");
		res.status(200).json(users);
	} catch (error) {
		next(error);
	}
};
