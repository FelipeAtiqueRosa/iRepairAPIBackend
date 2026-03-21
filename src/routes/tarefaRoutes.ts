import { Router } from "express";
import { TarefaController } from "../controllers/tarefaController";

const tarefaRoutes = Router();
const controller = new TarefaController();

tarefaRoutes.post("/tasks", controller.criarNovaTarefa);
tarefaRoutes.get("/tasks", controller.listarTarefas);
tarefaRoutes.get("/tasks/:id", controller.buscarTarefa);
tarefaRoutes.put("/tasks/:id", controller.atualizarTarefa);
tarefaRoutes.delete("/tasks/:id", controller.apagarTarefa);

export { tarefaRoutes };