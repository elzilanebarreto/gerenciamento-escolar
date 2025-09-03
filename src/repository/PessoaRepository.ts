import { Pessoa } from "../model/Pessoa";

export interface PessoaRepository{
    //CRUD
    procucarPorNumero(numero: number): void;
    listarTodas(): void;
    cadastrar(pessoa: Pessoa): void;
    atualizar(pessoa: Pessoa): void;
    deletar(numero: number): void;
}