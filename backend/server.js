const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let users = [];

// home
app.get("/", (req, res) => {
  res.send("Backend server is running successfully");
});

// register
app.post("/register", (req, res) => {
  const { email, password } = req.body;

  const userExists = users.find(u => u.email === email);
  if (userExists) {
    return res.status(400).json({ message: "User already exists" });
  }

  users.push({ email, password });
  res.json({ message: "Registered successfully" });
});

// login
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  res.json({ message: "Login successful" });
});
app.get("/users", (req, res) => {
  res.sendFile(__dirname + "/frontend/register.htm");
});
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});