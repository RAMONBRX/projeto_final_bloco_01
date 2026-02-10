import { Input } from "../util/Input";
import { Jogo } from "./Jogo";

export class JogoMidiaFisica extends Jogo {
  private _codigoCd: number;
  private _enderecoCliente?: string;

  constructor(
    id: number,
    nome: string,
    genero: string,
    tipo: number,
    tempoLocacao: number,
    preco: number,
    quantidade: number,
    plataforma: string,
    disponibilidade: boolean,
    codigoCd: number,
  ) {
    super(
      id,
      nome,
      genero,
      tipo,
      tempoLocacao,
      preco,
      quantidade,
      plataforma,
      disponibilidade,
    );
    this._codigoCd = codigoCd;
  }

  public get codigoCd(): number {
    return this._codigoCd;
  }

  public set codigoCd(value: number) {
    this._codigoCd = value;
  }

  public alugarJogo(quantidade: number): void {
    const disponivel = this.quantidade >= quantidade ? true : false;
    if (disponivel) {
      this.quantidade -= quantidade;
      if (this.quantidade === 0) {
        this.disponibilidade = false;
      }
      console.log("\nJogo alugado com sucesso!");
      console.log(" Retirar na loja fisica mais proxima em 3 dias uteis!");
    } else {
      console.log(
        `\nQuantidade Solicitada Não Disponivel! Quantidade Disponivel:${this.quantidade}`,
      );
    }
  }

  public visualizar(): void {
    super.visualizar();
    console.log(`Codigo do CD: ${this._codigoCd}`);
  }
}
