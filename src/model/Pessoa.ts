export abstract class Pessoa {
    private _id: number;
    private _nome: string;
    private _cpf: string;
    private _idade: number;
    private _email: string;
    private _telefone: string; 

    constructor(id: number, nome: string, cpf: string, idade: number, email: string, telefone: string){
        this._id = id;
        this._nome = nome;
        this._cpf = cpf;
        this._idade = idade;
        this._email = email;
        this._telefone = telefone;
    }

    public get id (): number{
        return this._id;
    };

    public set id(id: number){
        this._id = id;
    }

    public get nome (): string{
        return this._nome;
    };

    public set nome(nome: string){
        this._nome = nome;
    }

    public get cpf (): string {
        return this._cpf;
    };

    public set cpf(cpf: string) {
        this._cpf = cpf;
    }

    public get idade (): number {
        return this._idade;
    };

    public set idade(idade: number) {
        this._idade = idade;
    }

    public get email (): string {
        return this._email;
    };

    public set email(email: string) {
        this._email = email;
    }

    public get telefone (): string {
        return this._telefone;
    };

    public set telefone(telefone: string) {
        this._telefone = telefone;
    }

    public entrar():void {
        console.log(`Entrada liberada para: ${this._nome}.`);
    }

    public falar(): void {
        console.log(`${this._nome} falou pouco, mas falou bonito.`)
    }

    public visualizar(): void {
        console.log('\n\n*******************************');
        console.log('Dados da Pessoa:');
        console.log('*******************************');
        console.log(`Id: ${this._id}`);
        console.log(`Nome: ${this._nome}`);
        console.log(`Telefone: ${this._telefone}`);
        console.log(`CPF: não pode mostrar.`);
        console.log(`Idade: ${this._idade}`);
        console.log(`Email: ${this._email}`);
    }
}