// 1 - conexao
const mongoose = require('mongoose');

// Use the modern connection string. Allow override via MONGO_URI env var.
const MONGO_URI = process.env.MONGO_URI || 'mongodb+srv://admin:123456Aa!@cluster0.8pyvoyw.mongodb.net/?retryWrites=true&w=majority';

// Graceful connection with timeout and clear messages.
async function start() {
  try {
    await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 5000 });
    console.log('Estamos conectados ao MongoDB!');
  } catch (err) {
    console.error('Não foi possível conectar ao MongoDB:');
    console.error(err.message || err);
    console.error('Verifique se o serviço do MongoDB está rodando na máquina (127.0.0.1:27017).');
    console.error('No Windows você pode iniciar o serviço com:');
    console.error('  net start MongoDB');
    console.error('Ou executar o servidor diretamente (se instalou o MongoDB localmente):');
    console.error('  mongod --dbpath "C:\\data\\db"');
    // Exit with non-zero code to indicate failure but avoid an unhandled exception
    process.exit(1);
  }
}

start();

// Catch any unhandled promise rejections to keep output friendly
process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Rejection:', reason);
  // keep process exit behaviour (non-zero) to signal failure
  process.exit(1);
});

// // 2 - Criando um Schema

// const pessoaSchema = new mongoose.Schema({
//     nome: String,
//     idade: Number
// })

// // 3 - Criando um model

// const Pessoa = mongoose.model("Pessoa", pessoaSchema)

// const matheus = new Pessoa({
//     nome: "Matheus",
//     idade: 30
// })

// console.log(matheus.nome)
// console.log(matheus.idade)

// // 4 - Salvar dados

// // matheus.save(function(err) {
// //     if(err) {
// //         console.log(err)
// //     }
// // })

// // 5 - encontrar dados

// Pessoa.findOne({ nome: 'Matheus' }, function(err, pessoa) {
//     console.log(pessoa)
// })

// // 6 - insertmany

// // Pessoa.insertMany([
// //     {nome: "Pedro", idade: 40},
// //     {nome: "Maria", idade: 25},
// //     {nome: "José", idade: 23}
// // ])


// async function getPessoas() {
//     const pessoas = await Pessoa.find({}).exec()
//     console.log(pessoas)
// }

// getPessoas()

// // 7 - Deletar

// getPessoa("José")

// Pessoa.deleteOne({ nome: "José"}).exec()

// async function getPessoa(nome) {
//     const pessoa = await Pessoa.find({nome: nome}).exec()
//     if(pessoa.length == 0) {
//         console.log("Esta pessoa não existe")
//     } else {
//         console.log(pessoa)
//     }
// }

// getPessoa("José")

// // 8 - atualizacao

// Pessoa.updateOne({ nome: "Maria" }, { idade: 66}).exec()

// getPessoa("Maria")

// // 9 - where

// async function getPessoaNomeIdade(nome, idade) {
//     const pessoa = await Pessoa
//     .where('idade').gte(idade)
//     .where('nome', nome)
//     .exec()

//     if(pessoa.length == 0) {
//         console.log("Esta pessoa não existe")
//     } else {
//         console.log(pessoa)
//     }
// }

// getPessoaNomeIdade("Matheus", 30)

