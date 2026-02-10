import { Colors } from "../util/Colors";
import { formatarMoeda } from "../util/Currency";

export abstract class Jogo{

    // Atributos da Classe
    private _id: number;
    private _nome: string;
    private _genero: string;
    private _tipo: number;
    private _tempoLocacao: number;
    private _preco: number;
    private _quantidade: number;
    private _disponibilidade: boolean;
    

    // Método Construtor
	constructor(id: number, nome: string, genero : string, tipo: number,tempoLocacao : number, preco: number, quantidade : number, disponibilidade : boolean) {
		this._id = id;
		this._nome = nome;
        this._genero = genero;
		this._tipo = tipo;
        this._tempoLocacao = tempoLocacao;
		this._preco = preco;
        this._quantidade = quantidade;
        this._disponibilidade = disponibilidade;
	}
	
    // Métodos Get e Set
	public get id(): number {
		return this._id;
	}


	public get nome(): string {
		return this._nome;
	}

    public get genero(): string {
        return this._genero
    }
	public get tipo(): number {
		return this._tipo;
	}

    public get tempoLocacao(): number {
		return this._tempoLocacao;
	}

	public get preco(): number {
		return this._preco;
	}

    public get quantidade(): number {
		return this._quantidade;
	}

    public get disponibilidade(): boolean {
		return this._disponibilidade;
	}


	public set id(value: number) {
		this._id = value;
	}


	public set nome(value: string) {
		this._nome = value;
	}
    
	public set genero(value: string) {
		this._genero = value;
	}

	public set tipo(value: number) {
		this._tipo = value;
	}

    public set tempoLocacao(value: number) {
		this._tempoLocacao = value;
	}

	public set preco(value: number) {
		this._preco = value;
	}

    public set quantidade(value: number) {
		this._quantidade = value;
	}

    public set disponibilidade(value: boolean) {
		this._disponibilidade = value;
	}

    //Métodos Auxiliares
    public vericarDisponibilidade(quantidade : number): boolean{
        if(this._quantidade >= quantidade){
            return true
        }else
            return false
    }

    public visualizar(): void {
        
        let tipo: string;

        switch(this._tipo){
            case 1:
                tipo = "Jogo Midia Digital";
            break;
            case 2:
                tipo = "Jogo Midia Fisica";
            break;
            default:
                tipo = "Tipo Inválido";
        }

        console.log("\n************************************");
        console.log("        DADOS DO Jogo               ");
        console.log("************************************");
        console.log(`Id do jogo: ${this._id}`);
        console.log(`Nome do jogo: ${this._nome}`);
        console.log(`Genero do jogo: ${this._genero}`);
        console.log(`Tipo de jogo: ${tipo}`);
        console.log(`Tempo de Locação: ${this.tempoLocacao} dias`);
        console.log(`Preço do jogo: R$ ${formatarMoeda(this._preco)}`);
        console.log(`Quantidade Disponivel: ${this._quantidade}`);

    }
}