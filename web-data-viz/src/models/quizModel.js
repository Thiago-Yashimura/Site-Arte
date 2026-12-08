var database = require("../database/config") // importa o arquivo do banco config.js

function salvarSql(idUsuario, estilo){
     // Primeiro procura se o usuário já tem um resultado salvo
    var instrucaoBusca = `
        SELECT id FROM resultadoQuiz WHERE fk_usuario = ${idUsuario};`
    console.log('Executando instrução SQL: ' + instrucaoBusca)

    return database.executar(instrucaoBusca)
        .then( function (resultadoBusca) {
            if (resultadoBusca.length > 0) {
                // atualiza o estilo e a data do resultado caso esse usuário ja tenha feito o quiz
                var instrucaoUpdate = `
                    UPDATE resultadoQuiz
                    SET estiloArte = '${estilo}', dataResultado = CURRENT_TIMESTAMP
                    WHERE fk_usuario = ${idUsuario};`
                console.log('Executando instrução SQL: ' + instrucaoUpdate)
                return database.executar(instrucaoUpdate)
            } else {
                // insere um novo resultado caso ele não retorne nenhum usuário
                var instrucaoInsert = `
                    INSERT INTO resultadoQuiz ( fk_usuario, estiloArte ) VALUES (${idUsuario}, '${estilo}');`
                console.log('Executando instrução SQL: ' + instrucaoInsert)
                return database.executar(instrucaoInsert)
            }
        })
}

module.exports = {salvarSql}