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

// usuário pré-cadastrado
const users = [{ login: "admin", password: bcrypt.hashSync("12345678", 10) }];

// listar (debug)
app.get("/users", (req, res) => {
  res.json(users.map((u) => ({ login: u.login, password: u.password })));
});

// ----- TASKS (endpoints simples, em memória) -----
// estrutura de task: { id, title, description, completed, category, owner }
let nextTaskId = 1;
const tasks = [
  {
    id: nextTaskId++,
    title: "Tarefa de exemplo",
    description: "Uma tarefa seed",
    completed: false,
    category: "Trabalho",
    owner: users[0].login,
  },
];

// middleware simples para proteger rotas usando o token JWT
function authenticateToken(req, res, next) {
  const auth = req.headers["authorization"] || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;
  if (!token) return res.status(401).json({ message: "Token ausente" });
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload; // { login }
    next();
  } catch (err) {
    return res.status(401).json({ message: "Token inválido" });
  }
}

// listar tarefas do usuário autenticado
app.get("/tasks", authenticateToken, (req, res) => {
  const userTasks = tasks.filter((t) => t.owner === req.user.login);
  res.json(userTasks);
});

// criar nova tarefa
app.post("/tasks", authenticateToken, (req, res) => {
  const { title, description, category } = req.body || {};
  if (!title) return res.status(400).json({ message: "Título é obrigatório" });
  const task = {
    id: nextTaskId++,
    title,
    description: description || "",
    category: category || "",
    completed: false,
    owner: req.user.login,
  };
  tasks.push(task);
  res.status(201).json(task);
});

// atualizar tarefa (title/description/completed/category)
app.put("/tasks/:id", authenticateToken, (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((t) => t.id === id && t.owner === req.user.login);
  if (!task) return res.status(404).json({ message: "Tarefa não encontrada" });
  const { title, description, completed, category } = req.body || {};
  if (title !== undefined) task.title = title;
  if (description !== undefined) task.description = description;
  if (completed !== undefined) task.completed = Boolean(completed);
  if (category !== undefined) task.category = category;
  res.json(task);
});

// remover tarefa
app.delete("/tasks/:id", authenticateToken, (req, res) => {
  const id = Number(req.params.id);
  const idx = tasks.findIndex((t) => t.id === id && t.owner === req.user.login);
  if (idx === -1)
    return res.status(404).json({ message: "Tarefa não encontrada" });
  const removed = tasks.splice(idx, 1)[0];
  res.json(removed);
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
