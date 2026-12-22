import express from "express";
import bcrypt from "bcrypt";
import users  from "../data/users.js";
import { resSucces, resError } from "../res/res.js";

const router = express.Router();

// Route Login
router.post("/login", async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // Validasi input
        if (!email || !password) {
            return res.status(400)
            .json(resError("Email dan Password wajib diiisi", null));
        }

        // Cari user berdasarkan email 
        const foundUser = users.find((e) => e.email.toLowerCase() === email.toLowerCase());

        if (!foundUser) {
            return res.status(401)
            .json(resError("Email atau Password salah", null));
        }

        // Cek password menggunakan bcrypt
        const match = await bcrypt.compare(password, foundUser.password);

        if (!match) {
            return res.status(401)
            .json(resError("Email atau Password salah", null));
        }

        // Hilangkan password dari response
        const { password: _, ...safeUser } = foundUser;

        return res.status(200)
        .json(resSucces("Login Berhasil", safeUser));

    } catch (error) {
        next(error);
    }
});

export default router;