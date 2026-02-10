import { Colors } from "./src/util/Colors";
import { Input } from "./src/util/Input";

export function main() {

    let opcao: number;

    while (true) {

        console.log(Colors.bg.black, Colors.fg.blue, 
                    "*****************************************************");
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
        console.log("                                                     ", 
        Colors.reset);

        console.log("Entre com a opção desejada: ");
        opcao = Input.questionInt("");

        if (opcao === 0) {
            console.log(Colors.fg.greenstrong, "\nLocadora de Jogos GGIZI - O melhor catalogo do mercado!");
            sobre();
            console.log(Colors.reset, "");
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                console.log(Colors.fg.whitestrong, "\n\nAdicionar Jogo\n\n", Colors.reset);
                
                keyPress()
                break;
            case 2:
                console.log(Colors.fg.whitestrong, "\n\nListar todos os Jogos\n\n", Colors.reset);

                keyPress()
                break;
            case 3:
                console.log(Colors.fg.whitestrong, "\n\nConsultar dados do Jogo - por id\n\n", Colors.reset);

                keyPress()
                break;
            case 4:
                console.log(Colors.fg.whitestrong, "\n\nAtualizar dados do Jogo\n\n", Colors.reset);

                keyPress()
                break;
            case 5:
                console.log(Colors.fg.whitestrong, "\n\nApagar um Jogo\n\n", Colors.reset);

                keyPress()
                break;
            default:
                console.log(Colors.fg.whitestrong, "\nOpção Inválida!\n", Colors.reset);

                keyPress()
        }
    }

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
    console.log(Colors.reset,"\nPressione enter para continuar...");
    Input.prompt();
}

main();