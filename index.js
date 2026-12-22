import { errorHandling, getUsers,postUser,updateUser,deleteUser } from "./controller/control.js";
import express from "express";
import routeLogin from "./controller/routeLogin.js"
const app = express();
app.use(express.json());

const PORT = 3000;

// contoh penggunaan
app.use(routeLogin);
app.get("/users",getUsers);
// ini buat nangkep error
app.use(errorHandling)
app.listen(PORT, () => {
    console.log("Server berjalan di port 3000");
})