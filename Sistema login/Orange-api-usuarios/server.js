const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const port = 3000;

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret";

const app = express();
app.use(express.json());

// CORS para o Vite dev server
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// seed de usuário (apenas dev)
const users = [{ login: "bysa", password: bcrypt.hashSync("12345678", 10) }];

// listar (debug)
app.get("/users", (req, res) => {
  res.json(users.map((u) => ({ login: u.login, password: u.password })));
});

// registrar usuário (POST /users)
// app.post("/users", async (req, res) => {
//   try {
//     const { login, password } = req.body;
//     if (!login || !password)
//       return res
//         .status(400)
//         .json({ message: "Login e senha são obrigatórios" });
//     if (users.find((u) => u.login === login))
//       return res.status(409).json({ message: "Usuário já existe" });

//     const hashedPassword = await bcrypt.hash(password, 10);
//     users.push({ login, password: hashedPassword });
//     return res.status(201).json({ login });
//   } catch {
//     return res.status(500).json({ message: "Erro no servidor" });
//   }
// });

// autenticar (POST /users/login) — retorna token JWT
app.post("/users/login", async (req, res) => {
  try {
    const { login, password } = req.body;
    const user = users.find((u) => u.login === login);
    if (!user)
      return res.status(401).json({ message: "Credenciais inválidas" });

    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return res.status(401).json({ message: "Credenciais inválidas" });

    const token = jwt.sign({ login: user.login }, JWT_SECRET, {
      expiresIn: "2h",
    });
    return res.json({ token, login: user.login });
  } catch {
    return res.status(500).json({ message: "Erro no servidor" });
  }
});

app.listen(port, () =>
  console.log(`Servidor rodando em http://localhost:${port}`)
);
