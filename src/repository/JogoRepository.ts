import { Jogo } from "../model/Jogo";

export interface JogoRepository{
    adicionarJogo(jogo : Jogo):void;
    procurarPorId(id : number):void;
    listarTodosJogos(): void;
    deletarJogoPorId(id: number): void;
    AtualizarJogo(jogo: Jogo): void;
}
