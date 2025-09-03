import { Pessoa } from "./Pessoa";

export class Professor extends Pessoa{
    private _materia: string;
    private _turno: string;

    constructor(id: number, nome: string, cpf: string, idade: number, email: string, telefone: string, materia: string, turno: string){
        super(id, nome, cpf, idade, email, telefone);
        this._materia = materia;
        this._turno = turno;
    }

    public get materia (): string{
        return this._materia;
    };

    public set materia(materia: string){
        this._materia = materia;
    }

    public get turno (): string{
        return this._turno;
    };

    public set turno(turno: string){
        this._turno = turno;
    }

    public ensinar(): void{
        console.log(`${this.nome} ensinou bonitinho e bem comportado.`);
    }

    public visualizar(): void {
        super.visualizar();
        console.log(`Materia: ${this._materia}.`);
        console.log(`Turno: ${this._turno}.`);
    }
}