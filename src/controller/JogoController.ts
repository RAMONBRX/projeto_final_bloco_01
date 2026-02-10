import { Jogo } from "../model/Jogo";
import { JogoRepository } from "../repository/JogoRepository";
import { Colors } from "../util/Colors";
import { Input } from "../util/Input";

export class JogoController implements JogoRepository {
  private listaJogos = new Array<Jogo>();

  public id = 0;

  adicionarJogo(jogo: Jogo): void {
    this.listaJogos.push(jogo);
    console.log(
      Colors.fg.green,
      `\nO Jogo número ${jogo.id} de nome ${jogo.nome} foi cadastrado com sucesso!`,
      Colors.reset,
    );
  }

  procurarPorId(id: number): void {
    const buscaJogo = this.buscarJogo(id);

    if (buscaJogo !== null) {
      buscaJogo.visualizar();
    } else
      console.log(
        Colors.fg.red,
        `\nO jogo de Id ${id} não foi encontrado!`,
        Colors.reset,
      );
  }

  listarTodosJogos(): void {
    for (let jogo of this.listaJogos) jogo.visualizar();
  }

  listarTodosJogosDisponiveis(): void {
    for (let jogo of this.listaJogos) {
      if (jogo.disponibilidade) {
        jogo.visualizar();
      }
    }
  }

  deletarJogoPorId(id: number): void {
    const buscaJogo = this.buscarJogo(id);
    let confirmacao: boolean;

    if (buscaJogo !== null) {
      buscaJogo.visualizar();
      console.log(
        "Deseja realmente deletar o jogo acima? (Y para Sim/ N para Não)",
      );
      confirmacao = Input.keyInYNStrict("");
      if (confirmacao) {
        this.listaJogos.splice(this.listaJogos.indexOf(buscaJogo), 1);
      }
    } else
      console.log(
        Colors.fg.red,
        `\nO jogo de Id ${id} não foi encontrado!`,
        Colors.reset,
      );
  }

  AtualizarJogo(jogo: Jogo): void {
    const buscaJogo = this.buscarJogo(jogo.id);

    if (buscaJogo !== null) {
      this.listaJogos[this.listaJogos.indexOf(buscaJogo)] = jogo;
      console.log(
        Colors.fg.green,
        `\nA Conta número ${jogo.id} foi atualizada com sucesso!`,
        Colors.reset,
      );
    } else
      console.log(
        Colors.fg.red,
        `\nA Conta número ${jogo.id} não foi encontrada!`,
        Colors.reset,
      );
  }

  public vericarDisponibilidade(jogo : Jogo, quantidade: number): boolean {
    if (jogo.quantidade >= quantidade) {
      return true;
    } else return false;
  }

  public gerarId(): number {
    return ++this.id;
  }

  public buscarJogo(id: number): Jogo | null {
    for (let jogo of this.listaJogos) {
      if (jogo.id === id) {
        return jogo;
      }
    }
    return null;
  }
}
