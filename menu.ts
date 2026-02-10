import { JogoController } from "./src/controller/JogoController";
import { JogoMidiaDigital } from "./src/model/JogoMidiaDigital";
import { JogoMidiaFisica } from "./src/model/JogoMidiaFisica";
import { Colors } from "./src/util/Colors";
import { Input } from "./src/util/Input";

const tipoJogos = ["Jogo Midia Digital", "Jogo Midia Fisica"];

const jogosController = new JogoController();

export function main() {
  let opcao: number;

  criarjogosTeste();

  while (true) {
    console.log(
      Colors.bg.black,
      Colors.fg.blue,
      "*****************************************************",
    );
    console.log("                                                     ");
    console.log("            LOCADORA DE JOGOS GGIZI                  ");
    console.log("                                                     ");
    console.log("*****************************************************");
    console.log("                                                     ");
    console.log("            1 - Adicionar jogo                       ");
    console.log("            2 - Listar todos os jogos                ");
    console.log("            3 - Buscar jogo por id                   ");
    console.log("            4 - Atualizar Dados do jogo              ");
    console.log("            5 - Apagar jogo                          ");
    console.log("            0 - Sair                                 ");
    console.log("                                                     ");
    console.log("*****************************************************");
    console.log(
      "                                                     ",
      Colors.reset,
    );

    console.log("Entre com a opção desejada: ");
    opcao = Input.questionInt("");

    if (opcao === 0) {
      console.log(
        Colors.fg.greenstrong,
        "\nLocadora de Jogos GGIZI - O melhor catalogo do mercado!",
      );
      sobre();
      console.log(Colors.reset, "");
      process.exit(0);
    }

    switch (opcao) {
      case 1: {
        console.log(
          Colors.fg.whitestrong,
          "\n\nAdicionar Jogo:\n\n",
          Colors.reset,
        );
        adicionarJogo();

        keyPress();
        break;
      }
      case 2: {
        console.log(
          Colors.fg.whitestrong,
          "\n\nListar todos os Jogos:\n\n",
          Colors.reset,
        );

        listarTodosJogos();

        keyPress();
        break;
      }
      case 3:
        {
          console.log(
            Colors.fg.whitestrong,
            "\n\nConsultar dados do Jogo - por id:\n\n",
            Colors.reset,
          );
        }
        listarJogoPorId();

        keyPress();
        break;
      case 4:
        {
          console.log(
            Colors.fg.whitestrong,
            "\n\nAtualizar dados do Jogo:\n\n",
            Colors.reset,
          );
          AtualizarJogo();
        }
        keyPress();
        break;
      case 5: {
        console.log(
          Colors.fg.whitestrong,
          "\n\nApagar um Jogo:\n\n",
          Colors.reset,
        );
        deletarJogoPorId();
        keyPress();
        break;
      }
      default:
        console.log(Colors.fg.whitestrong, "\nOpção Inválida!\n", Colors.reset);

        keyPress();
    }
  }
}

// Opção 1 do menu Adicionar Jogo
function adicionarJogo(): void {
  console.log("Digite o nome do Jogo: ");
  const nome = Input.question("");

  console.log("Digite o genero do Jogo: ");
  const genero = Input.question("");

  console.log("Digite o tipo do Jogo: ");
  const tipo = Input.keyInSelect(tipoJogos, "", { cancel: false }) + 1;

  console.log("Digite o tempo de locação do Jogo em dias: ");
  const tempoLocacao = Input.questionInt("");

  console.log("Digite o preço do Jogo: ");
  const preco = Input.questionFloat("");

  console.log("Digite a quantidade de copias disponiveis: ");
  const quantidade = Input.questionInt("");

  console.log("Digite a plataforma do jogo: ");
  const plataforma = Input.question("");

  switch (tipo) {
    case 1: {
      console.log("Digite o email da conta jogo: ");
      const conta = Input.question("");

      console.log("Digite a senha da conta do jogo: ");
      const senhaConta = Input.question("");

      jogosController.adicionarJogo(
        new JogoMidiaDigital(
          jogosController.gerarId(),
          nome,
          genero,
          tipo,
          tempoLocacao,
          preco,
          quantidade,
          "pc",
          quantidade > 0,
          conta,
          senhaConta,
        ),
      );
      break;
    }
    case 2: {
      console.log("Digite o codigo do CD do jogo: ");
      const codigoCd = Input.questionInt("");

      jogosController.adicionarJogo(
        new JogoMidiaFisica(
          jogosController.gerarId(),
          nome,
          genero,
          tipo,
          tempoLocacao,
          preco,
          quantidade,
          "pc",
          quantidade > 0,
          codigoCd,
        ),
      );
      break;
    }
  }
}

// opcao 2: listar todos os jogos
function listarTodosJogos() {
  jogosController.listarTodosJogos();
}

//opção 3: Procurar jogo por Id
function listarJogoPorId(): void {
  console.log("Digite o ID do jogo buscado: ");
  const id = Input.questionInt("");

  jogosController.procurarPorId(id);
}

// Opção 4: Atualizar dados do jogo
function AtualizarJogo() {
  console.log("Digite o ID do jogo buscado: ");
  const id = Input.questionInt("");

  const jogo = jogosController.buscarJogo(id);

  let nome = jogo?.nome;
  let genero = jogo?.genero;
  let tipo = jogo?.tipo;
  let tempoLocacao = jogo?.tempoLocacao;
  let preco = jogo?.preco;
  let quantidade = jogo?.quantidade;
  let plataforma = jogo?.plataforma;

  if (jogo !== null) {
    console.log(`Nome atual do jogo: ${nome}`);
    console.log("Digite o novo nome do Jogo: ");
    console.log("Pressione ENTER para manter o valor atual");
    nome = Input.question("", { defaultInput: nome });

    console.log(`Genero atual do jogo: ${genero}`);
    console.log("Digite o novo genero do Jogo: ");
    console.log("Pressione ENTER para manter o valor atual");
    genero = Input.question("", { defaultInput: genero });

    console.log(`Tempo do locação atual: ${tempoLocacao} dias`);
    console.log("Digite o novo tempo de locação do Jogo em dias: ");
    console.log("Pressione ENTER para manter o valor atual");
    tempoLocacao = Input.questionInt("", { defaultInput: tempoLocacao });

    console.log(`Preço atual do jogo: ${preco}`);
    console.log("Digite o novo preço do Jogo: ");
    console.log("Pressione ENTER para manter o valor atual");
    preco = Input.questionFloat("", { defaultInput: preco });

    console.log(`Quantidade atual  de copias do jogo: ${quantidade}`);
    console.log("Digite a nova quantidade de copias disponiveis: ");
    console.log("Pressione ENTER para manter o valor atual");
    quantidade = Input.questionInt("", { defaultInput: quantidade });

    console.log(`Plataforma atual do jogo: ${plataforma}`);
    console.log("Digite a nova plataforma do jogo: ");
    console.log("Pressione ENTER para manter o valor atual");
    plataforma = Input.question("", { defaultInput: plataforma });

    switch (tipo) {
      case 1: {
        let conta: string = (jogo as JogoMidiaDigital).contaDoJogo;
        console.log(`Email atual da conta do jogo: ${conta}`);
        console.log("Digite o novo email da conta jogo: ");
        console.log("Pressione ENTER para manter o valor atual");
        conta = Input.question("", { defaultInput: conta });

        let senhaConta: string = (jogo as JogoMidiaDigital).senhaDaConta;
        console.log(`Senha atual da conta do jogo: ${senhaConta}`);
        console.log("Digite a nova senha da conta do jogo: ");
        console.log("Pressione ENTER para manter o valor atual");
        senhaConta = Input.question("", { defaultInput: senhaConta });

        jogosController.AtualizarJogo(
          new JogoMidiaDigital(
            id,
            nome,
            genero,
            tipo,
            tempoLocacao,
            preco,
            quantidade,
            "pc",
            jogosController.vericarDisponibilidade(jogo, quantidade),
            conta,
            senhaConta,
          ),
        );
        break;
      }
      case 2: {
        let codigoCd = (jogo as JogoMidiaFisica).codigoCd;
        console.log(`Senha atual da conta do jogo: ${codigoCd}`);
        console.log("Digite o codigo do CD do jogo: ");
        console.log("Pressione ENTER para manter o valor atual");
        codigoCd = Input.questionInt("", { defaultInput: codigoCd });

        jogosController.AtualizarJogo(
          new JogoMidiaFisica(
            id,
            nome,
            genero,
            tipo,
            tempoLocacao,
            preco,
            quantidade,
            "pc",
            jogosController.vericarDisponibilidade(jogo, quantidade),
            codigoCd,
          ),
        );
        break;
      }
    }
  }
}

// Opçao 5: Apagar Jogo;
function deletarJogoPorId() {
  console.log("Digite o ID do jogo buscado: ");
  const id = Input.questionInt("");

  jogosController.deletarJogoPorId(id);
}

/* Função com os dados da pessoa desenvolvedora */
function sobre(): void {
  console.log("\n*****************************************************");
  console.log("Projeto Desenvolvido por: ");
  console.log("Ramon Alberto da Silva - ramon.all98@hotmail.com");
  console.log("github.com/RAMONBRX");
  console.log("https://www.linkedin.com/in/ramon-alberto/");
  console.log("*****************************************************");
}

/* Função de pausa entre as opções do menu */
function keyPress(): void {
  console.log(Colors.reset, "\nPressione enter para continuar...");
  Input.prompt();
}

function criarjogosTeste(): void {

  jogosController.adicionarJogo(
    new JogoMidiaDigital(
      jogosController.gerarId(),
      "Elden Ring",
      "Souls Like",
      1,
      30,
      50,
      2,
      "pc",
      true,
      "eldenring@gmail.com",
      "elden123.",
    ),
  );


  jogosController.adicionarJogo(
    new JogoMidiaFisica(
      jogosController.gerarId(),
      "Kingdom Hearts",
      "Hack and Slash",
      2,
      15,
      35,
      1,
      "xbox",
      true,
      20,
    ),
  );

  jogosController.adicionarJogo(new JogoMidiaDigital(
    jogosController.gerarId(),
    "boderlands",
    "fps",
    1,
    10,
    30,
    7,
    "playstation",
    true,
    "bordelands542@gmail.com",
    "bd23451."
  ))
}

main();
