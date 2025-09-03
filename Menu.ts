import { Aluno } from "./src/model/Aluno";
import { Professor } from "./src/model/Professor";

export function main() {
    console.log('Ta rodando o projeto');

    const aluno1 = new Aluno(1, 'Ana', '123456789', 25, 'ana@gmail.com', '923456789', '123697', 'AM159');
    aluno1.entrar();
    aluno1.falar();
    aluno1.estudar();
    aluno1.visualizar();

    const professor1 = new Professor(1, 'Julio', '951753963', 25, 'julio@gmail.com', '1125984233', 'Fisica', 'Vespertino');
    professor1.entrar();
    professor1.falar();
    professor1.ensinar();
    professor1.visualizar();
}

main();