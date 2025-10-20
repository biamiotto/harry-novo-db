import express from 'express';
import bruxoRoutes from "./src/routes/bruxoRoutes.js"
const app = express();
const PORT = 3001;

app.use(express.json());

app.get("/", (req, res) => {
    res.send("🚀 Servidor Funcionando...");
});

app.use('/bruxos', bruxoRoutes);

app.listen(PORT, () => {
  console.log(`🪄 API em http://localhost:${PORT}`);
});