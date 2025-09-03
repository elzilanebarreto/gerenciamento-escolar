import { cp } from "fs";
import { Pessoa } from "./Pessoa";

export class Aluno extends Pessoa{
    private _matricula: string;
    private _turma: string;

    constructor(id: number, nome: string, cpf: string, idade: number, email: string, telefone: string, matricula: string, turma: string){
        super(id, nome, cpf, idade, email, telefone);
        this._matricula = matricula;
        this._turma = turma;
    }

    public get matricula (): string{
        return this._matricula;
    };

    public set matricula(matricula: string){
        this._matricula = matricula;
    }

    public get turma (): string{
        return this._turma;
    };

    public set turma(turma: string){
        this._turma = turma;
    }

    public estudar(): void {
        console.log(`${this.nome} estudou bonitinho e bem comportado.`);
    }

    // Poliomorfismo: mesmo métodos com acréscimo de algo
    public visualizar(): void {
        super.visualizar();
        console.log(`Matricula: ${this._matricula}.`);
        console.log(`Turma: ${this._turma}.`);
    }
}