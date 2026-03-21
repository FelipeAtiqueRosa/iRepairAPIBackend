import express from "express";
import { tarefaRoutes } from "./routes/tarefaRoutes";

const app = express();

app.use(express.json());

app.use("/tasks", tarefaRoutes);


app.listen(3000, () => {
    console.log(`Servidor rodando na porta 3000`);
})