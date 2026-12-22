import {
  errorHandling,
  getUsers,
  postUser,
  updateUser,
  updateUser2,
  deleteUser,
} from "./controller/control.js";
import express from "express";
import routeLogin from "./controller/routeLogin.js";
const app = express();
app.use(express.json());

const PORT = 3000;

// contoh penggunaan
app.use(routeLogin);

// untuk melihat seluruh user
app.get("/users", getUsers);

// untuk menambahkan user
app.post("/users", postUser);

// melihat perbedaan put dan patch :)
// untuk mengganti seluruh field (kalu ada field yang kosing dia akan mengisinya undefined)
app.put("/users/put/:id",updateUser);

// untuk update user bisa salah satu fieldnya saja
app.patch("/users/patch/:id",updateUser2);

// untuk delete user
app.delete("/users/:id",deleteUser)

// ini buat nangkep error semua method
app.use(errorHandling);
app.listen(PORT, () => {
  console.log(`server berjalan di port http://localhost:${PORT}`);
});
