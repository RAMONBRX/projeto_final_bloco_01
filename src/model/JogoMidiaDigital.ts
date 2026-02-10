import { Jogo } from "./Jogo";

export class JogoMidiaDigital extends Jogo {
  private _plataforma: string;
  private _contaDoJogo: string;
  private _senhaDaConta: string;

  constructor(
    id: number,
    nome: string,
    genero: string,
    tipo: number,
    tempoLocacao: number,
    preco: number,
    quantidade: number,
    disponibilidade: boolean,
    plataforma: string,
    contaDoJogo: string,
    senhaDaConta: string,
  ) {
    super(
      id,
      nome,
      genero,
      tipo,
      tempoLocacao,
      preco,
      quantidade,
      disponibilidade,
    );
    this._contaDoJogo = contaDoJogo;
    this._senhaDaConta = senhaDaConta;
    this._plataforma = plataforma;
  }

  public get contaDoJogo(): string {
    return this._contaDoJogo;
  }

  public get senhaDaConta(): string {
    return this._senhaDaConta;
  }

  public set contaDoJogo(value: string) {
    this._contaDoJogo = value;
  }

  public set senhaDaConta(value: string) {
    this._senhaDaConta = value;
  }

  public alugarJogo(quantidade: number): void {
    const disponivel = this.vericarDisponibilidade(quantidade);
    if (disponivel) {
      this.quantidade -= quantidade;
      if (this.quantidade === 0) {
        this.disponibilidade = false;
      }
      console.log("\nJogo alugado com sucesso! ");
      console.log(`\n Conta do Jogo: ${this.contaDoJogo}`);
      console.log(`\n Conta do Jogo: ${this.senhaDaConta}`);
    } else {
      console.log(
        `\nQuantidade Solicitada Não Disponivel! Quantidade Disponivel:${this.quantidade}`,
      );
    }
  }

  public visualizar(): void {
    super.visualizar();
    console.log(`Plataforma do Jogo: ${this._plataforma}`);
  }
}
