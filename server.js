const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static("public"));

let users = [];

app.post("/register", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.json({ message: "All fields required" });
  }

  users.push({ name, email });
  res.json({ message: "User registered successfully!" });
});

app.get("/users", (req, res) => {
  res.json(users);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});