// Encontra todos os botoes das perguntas
const perguntas = document.querySelectorAll(".pergunta");

// Adiciona um clique em cada pergunta
perguntas.forEach(function(pergunta) {
    pergunta.addEventListener("click", function() {

        // Encontra a resposta que vem depois do botao
        const resposta = pergunta.nextElementSibling;

        // Mostra ou esconde a resposta
        resposta.classList.toggle("aberta");
    });
});
