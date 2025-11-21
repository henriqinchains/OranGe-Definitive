const express = require("express");
const app = express();
const port = 3000;
const bcrypt = require("bcrypt");

app.use(express.json());

const users = [{ login: "bysa", password: bcrypt.hashSync("12345678", 10) }];

app.get("/users", (req, res) => {
  res.json(users);
});

app.post("/users", async (req, res) => {
  try {
    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    const user = { login: req.body.login, password: hashedPassword };
    users.push(user);
    res.status(201).send();
  } catch {
    res.status(500).send();
  }
});

app.post("/users/login", async (req, res) => {
  const user = users.find((user) => user.login === req.body.login);
  if (user == null) {
    return res.status(400).json({ message: "Usuário não encontrado" });
  }
  try {
    if (await bcrypt.compare(req.body.password, user.password)) {
      res.send("Login bem-sucedido");
    } else {
      res.status(400).json({ message: "Usuário ou senha incorretos" });
    }
  } catch {
    res.status(500).send();
  }
});

app.listen(port, () =>
  console.log(`Servidor rodando em http://localhost:${port}`)
);
