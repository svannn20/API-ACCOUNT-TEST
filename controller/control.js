import { resSucces as resSuc, resError as resErr } from "../res/res.js";
import users from "../data/users.js";
import bcrypt from "bcrypt";
const SALT = 11;

// function Hashing Password
async function hashingPass(pass) {
  return bcrypt.hash(pass, SALT);
}

function safeUser(user) {
  const { password: _, ...safeUser } = user;
  return safeUser;
}
// function errorHandling
function errorHandling(err, req, res, next) {
  console.error(err);

  const statusCode = err.statusCode || err.status || 500;
  const message =
    statusCode === 500 ? "Terjadi Kesalahan Pada Server" : err.message;

  return res.status(statusCode).json(resErr(message, null));
}

// function getUsers
function getUsers(req, res, next) {
  try {
    res.status(200).json(resSuc("Data Users", users));
  } catch (error) {
    next(error);
  }
}

// function postUsers
async function postUser(req, res, next) {
  try {
    const { nama, email, password } = req.body;

    if (!nama || !email || !password) {
      const err = new Error("Wajib Di isi fieldnya terlebih dahulu");
      err.statusCode = 400;
      throw err;
    }

    const exist = users.find(
      (e) => e.email.toLowerCase() === email.toLowerCase(),
    );
    if (exist) {
      const err = new Error("Email Sudah Terdaftar !");
      err.statusCode = 409;
      throw err;
    }

    const hashPass = await hashingPass(password);
    const nextId = users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1;
    const createdUser = {
      id: nextId,
      nama: nama,
      email: email,
      password: hashPass,
    };
    users.push(createdUser);

    return res
      .status(200)
      .json(resSuc("Data User Berhasil Terdaftar", safeUser(createdUser)));
  } catch (error) {
    return next(error);
  }
}

// function updateUser pake put
async function updateUser(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      const err = new Error("Users ID Tidak Valid");
      err.statusCode = 400;
      throw err;
    }
    const index = users.findIndex((e) => e.id === id);
    if (index === -1) {
      const err = new Error("User Tidak Ditemukan ");
      err.statusCode = 404;
      throw err;
    }

    const { nama, email, password } = req.body;

    if (email) {
      const duplicate = users.find(
        (e, idx) =>
          idx !== index &&
          e.email.trim().toLowerCase() === email.trim().toLowerCase(),
      );
      if (duplicate) {
        const err = new Error("Email Sudah Terdaftar Coba Lagi !");
        err.statusCode = 409;
        throw err;
      }
    }

    const nextEmail = String(email).trim().toLowerCase();
    const nextNama = nama !== undefined ? String(nama).trim() : foundUser.nama;
    const foundUser = users[index];
    const updatedPass = password
      ? await hashingPass(password)
      : foundUser.password;

    const updatedUser = {
      id: foundUser.id,
      nama: nextNama,
      email: nextEmail,
      password: updatedPass,
    };

    users[index] = updatedUser;
    return res
      .status(200)
      .json(resSuc("Data User Berhasil Di Update", safeUser(updatedUser)));
  } catch (error) {
    return next(error);
  }
}

// fucntion DeleteUser
function deleteUser(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      const err = new Error("Users ID tidak Valid");
      err.statusCode = 400;
      throw err;
    }
    const index = users.findIndex((e) => e.id === id);
    if (index === -1) {
      const err = new Error(`User Dengan ID ${id} Tidak Ditemukan `);
      err.statusCode = 404;
      throw err;
    }

    const deleteUser = users.splice(index, 1);
    const deletedUser = deleteUser[0];
    return res
      .status(200)
      .json(resSuc("Data User Berhasil Dihapus", safeUser(deletedUser)));
  } catch (error) {
    return next(error);
  }
}

// update user pake patch
async function updateUser2(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      const err = new Error("Gagal ID tidak valid");
      err.statusCode = 400;
      throw err;
    }
    const index = users.findIndex((e) => e.id === id);
    if (index === -1) {
      const err = new Error("User Tidak Ditemukan");
      err.statusCode = 404;
      throw err;
    }

    const { nama, email, password } = req.body || {};
    const updates = {};

    if (nama !== undefined) {
      const cleanNama = String(nama).trim();
      if (!cleanNama) {
        const err = new Error("Nama Tidak Boleh Kosong");
        err.statusCode = 400;
        throw err;
      }
      updates.nama = cleanNama;
    }

    if (email !== undefined) {
      const cleanEmail = String(email).trim();
      if (!cleanEmail) {
        const err = new Error("Email Tidak Boleh Kosong");
        err.statusCode = 400;
        throw err;
      }

      const duplicate = users.find(
        (e, idx) => idx !== index && e.email.toLowerCase() === cleanEmail,
      );
      if (duplicate) {
        const err = new Error("Email Sudah Terdaftar Coba Lagi !");
        err.statusCode = 409;
        throw err;
      }

      updates.email = cleanEmail;
    }
    if (password !== undefined) {
      const stringPass = String(password);
      if (!stringPass) {
        const err = new Error("Password Tidak Boleh Kosong");
        err.status = 400;
        throw err;
      }
      updates.password = await hashingPass(stringPass);
    }

    if (Object.keys(updates).length === 0) {
      const err = new Error("Minimal Update satu Field");
      err.statusCode = 400;
      throw err;
    }

    const foundUser = users[index];
    const updateUser = {
      ...foundUser,
      ...updates,
    };

    users[index] = updateUser;

    return res
      .status(200)
      .json(resSuc("Data User Berhasil Di Update", safeUser(updateUser)));
  } catch (error) {
    return next(error);
  }
}

export { errorHandling, getUsers, postUser, updateUser, updateUser2, deleteUser };
