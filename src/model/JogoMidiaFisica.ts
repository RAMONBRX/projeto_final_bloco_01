import { Input } from "../util/Input";
import { Jogo } from "./Jogo";

export class JogoMidiaFisica extends Jogo{
    private _codigoCd : number;
    private _enderecoCliente?: string;

    constructor(id: number, nome: string, genero : string, tipo: number,tempoLocacao : number, preco: number, quantidade : number, disponibilidade : boolean, codigoCd : number){
        super(id, nome, genero, tipo,tempoLocacao, preco, quantidade, disponibilidade);
        this._codigoCd = codigoCd;
    }

    
    public alugarJogo(quantidade: number):void{
        const disponivel = this.vericarDisponibilidade(quantidade)
        if(disponivel){
            this.quantidade -= quantidade;
            if(this.quantidade === 0){
                this.disponibilidade = false;
            }
            console.log("\nJogo alugado com sucesso!");
            console.log("Insira o endereço para envio:");
            this._enderecoCliente = Input.question("");

            
        }else{
            console.log(`\nQuantidade Solicitada Não Disponivel! Quantidade Disponivel:${this.quantidade}`)
        }
    }

    public visualizar(): void {
        super.visualizar();
        console.log(`Codigo do CD: ${this._codigoCd}`)
    }
}