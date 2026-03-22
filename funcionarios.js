class Funcionario {
    constructor(nome, idade) {
        if (new.target === Funcionario) {
            throw new Error("Não é possível instanciar uma classe abstrata diretamente.");
        }
        this.nome = nome;
        this.idade = idade;
    }

    calcularSalario() {
        throw new Error("Método calcularSalario deve ser implementado pelas subclasses.");
    }

    apresentar() {
        return `Olá, meu nome é ${this.nome} e tenho ${this.idade} anos.`;
    }
}

class Gerente extends Funcionario {
    constructor(nome, idade, departamento) {
        super(nome, idade);
        this.departamento = departamento;
    }

    calcularSalario() {
        return 5000;
    }

    apresentar() {
        return `${super.apresentar()} Sou gerente do departamento de ${this.departamento}.`;
    }
}

class Desenvolvedor extends Funcionario {
    constructor(nome, idade, linguagem) {
        super(nome, idade);
        this.linguagem = linguagem;
    }

    calcularSalario() {
        return 4000;
    }

    apresentar() {
        return `${super.apresentar()} Sou desenvolvedor especializado em ${this.linguagem}.`;
    }
}

const gerente1 = new Gerente("João Silva", 45, "Vendas");
const dev1 = new Desenvolvedor("Maria Santos", 30, "JavaScript");
const dev2 = new Desenvolvedor("Pedro Oliveira", 28, "Python");

console.log(gerente1.apresentar());
console.log("Salário:", gerente1.calcularSalario());

console.log(dev1.apresentar());
console.log("Salário:", dev1.calcularSalario());

console.log(dev2.apresentar());
console.log("Salário:", dev2.calcularSalario());