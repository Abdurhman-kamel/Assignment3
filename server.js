
const express = require("express");
const fs = require("fs/promises");
const path = require("path");

const app = express();
const PORT = 3000;

const usersFile = path.resolve("./users.json");

app.use(express.json());

async function readUsers() {
  const data = await fs.readFile(usersFile, "utf-8");
  return JSON.parse(data);
}

async function writeUsers(users) {
  await fs.writeFile(usersFile, JSON.stringify(users, null, 2));
}

// 1. Add User
app.post("/user", async (req, res) => {
  const users = await readUsers();
  const { name, age, email } = req.body;

  for (const id in users) {
    if (users[id].email === email) {
      return res.status(409).json({ message: "Email already exists." });
    }
  }

  const id = Date.now().toString();

  users[id] = {
    id,
    name,
    age,
    email
  };

  await writeUsers(users);

  res.json({ message: "User added successfully." });
});

// 2. Update User
app.patch("/user/:id", async (req, res) => {
  const users = await readUsers();
  const id = req.params.id;

  if (!users[id]) {
    return res.status(404).json({ message: "User ID not found." });
  }

  const { name, age, email } = req.body;

  if (email) {
    for (const userId in users) {
      if (userId !== id && users[userId].email === email) {
        return res.status(409).json({ message: "Email already exists." });
      }
    }
  }

  if (name !== undefined) users[id].name = name;
  if (age !== undefined) users[id].age = age;
  if (email !== undefined) users[id].email = email;

  await writeUsers(users);

  res.json({ message: "User updated successfully." });
});

// 3. Delete User
app.delete("/user/:id", async (req, res) => {
  const users = await readUsers();
  const id = req.params.id;

  if (!users[id]) {
    return res.status(404).json({ message: "User ID not found." });
  }

  delete users[id];

  await writeUsers(users);

  res.json({ message: "User deleted successfully." });
});

// 4. Get User By Name
app.get("/user/getByName", async (req, res) => {
  const users = await readUsers();
  const name = req.query.name;

  for (const id in users) {
    if (users[id].name === name) {
      return res.json(users[id]);
    }
  }

  res.status(404).json({ message: "User name not found." });
});

// 5. Get All Users
app.get("/user", async (req, res) => {
  const users = await readUsers();

  res.json(users);
});

// 6. Filter Users By Minimum Age
app.get("/user/filter", async (req, res) => {
  const users = await readUsers();
  const minAge = Number(req.query.minAge);

  const result = {};

  for (const id in users) {
    if (users[id].age >= minAge) {
      result[id] = users[id];
    }
  }

  if (Object.keys(result).length === 0) {
    return res.status(404).json({ message: "No user found." });
  }

  res.json(result);
});

// 7. Get User By ID
app.get("/user/:id", async (req, res) => {
  const users = await readUsers();
  const id = req.params.id;

  if (!users[id]) {
    return res.status(404).json({ message: "User not found." });
  }

  res.json(users[id]);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
