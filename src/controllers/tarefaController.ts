import { Request, Response } from "express";
import { TarefaService } from "../services/tarefaService";

const service = new TarefaService();

export class TarefaController {

    criarNovaTarefa(req: Request, res: Response) {
        const { title }= req.body;
        const tarefa = service.criarNovaTarefa(title);
        return res.status(201).json(tarefa);
    }

    listarTarefas(req: Request, res: Response){
        const tarefas = service.listarTarefas();
        return res.status(200).json(tarefas);
    }

    buscarTarefa(req: Request, res: Response){
        const id = Number(req.params.id);
        const tarefa = service.buscarTarefa(id);
        if (tarefa != null){
            return res.json(tarefa);
        }
        else {
            return res.status(404).json( {error: "Tarefa não encontrada"} );
        }
    }

    atualizarTarefaTitle(req: Request, res: Response){
        const { title } = req.body;
        const id = Number(req.params.id);
        const tarefa = service.atualizarTarefaTitle(id, title);
        if (tarefa != null){
            return res.json(tarefa);
        }
        return res.status(404).json({ error: "Tarefa não encontrada"});
    }

    atualizarTarefaCompleted(req: Request, res: Response){
        const { completed } = req.body;
        const id = Number(req.params.id);
        const tarefa = service.atualizarTarefaCompleted(id, completed);
        if (tarefa != null){
            return res.json(tarefa);
        }
        return res.status(404).json({ error: "Tarefa não encontrada"});
    }

    apagarTarefa(req: Request, res: Response) {
        const id = Number(req.params.id);
        const tarefaApagada = service.apagarTarefa(id);
        if (tarefaApagada) {
            return res.status(204).send();
        }
        else {
            return res.status(404).json({ error: "Tarefa não encontrada"});
        }

    }
}