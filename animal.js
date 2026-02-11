function Animal(nome, raca, idade, tamanho, cor) {

    this.nome = nome;
    this.raca = raca;
    this.tamanho = tamanho;
    this.cor = cor;
    
    let _idade = idade;

    this.getIdade = function() {
        return _idade;
    }

    this.setIdade = function(valor) {
        if (typeof valor === 'number') {
            _idade = valor;
        }
    }

    this.getDescricao = function() {
        return `Nome do animal: ${nome}, Raça: ${raca}, Idade: ${this.getIdade()}, Tamanho: ${tamanho}, Cor: ${cor}`;
    }
}

    class Cachorro extends Animal {
        
        emitirSom() {
            return "Au au!";
        }

        protegerCasa() {
            return `${this.nome} está protegendo a casa!!`;
        }
    }

    class Gato extends Animal {
        
        emitirSom() {
            return "Miau!";
        }

        protegerCasa() {
            return `${this.nome} está dormindo!!`;
        }
    }

const cachorro1 = new Cachorro("Rex", "Labrador", 3, "Grande", "Caramelo");
const cachorro2 = new Cachorro("Thor", "Pastor Alemão", 5, "Grande", "Preto");
const gato1 = new Gato("Mingau", "Siamês", 2, "Pequeno", "Branco");
const gato2 = new Gato("Meia Noite", "Siamês alemão", 12, "Grande", "Preto");
const cachorro3 = new Cachorro("Lua", "Golden", 1, "Grande", "Dourado claro");
const cachorro4 = new Cachorro("Jupiter", "Border Collie", 1, "Médio", "Marrom com Branco");

const animais = [cachorro1, cachorro2, gato1, gato2, cachorro3, cachorro4];

animais.forEach(animal => {
    console.log(animal.getDescricao());
    console.log(animal.emitirSom()); // comportamento diferente
    console.log(animal.protegerCasa()); //comporrtamento para cachorro
    console.log("----------------");
});