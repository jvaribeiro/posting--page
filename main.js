// 1. Seletores Essenciais
const form = document.querySelector('#form-post');
const inputTitulo = document.querySelector('#titulo');
const inputConteudo = document.querySelector('#conteudo');

const renderizadorTitulo = document.querySelector('#titulo-renderizar');
const renderizadorConteudo = document.querySelector('#conteudo-renderizar');

// 2. Evento de Submit
form.addEventListener('submit', function(event) {
    event.preventDefault(); // Previne o reload da página

    // 3. Montagem do Objeto
    const data = {
        title: inputTitulo.value,
        body: inputConteudo.value,
        userId: 1
    };

    // 4. Chamada Fetch API
    fetch('https://jsonplaceholder.typicode.com/posts', {
        method: "POST",
        body: JSON.stringify(data),
        headers: { "Content-type": "application/json; charset=UTF-8" }
    })
    .then(response => response.json())
    .then(json => {
        // 5. Renderização do Retorno
        renderizadorTitulo.innerHTML = json.title;
        renderizadorConteudo.innerHTML = json.body;

        // Limpa os campos após postar
        inputTitulo.value = '';
        inputConteudo.value = '';
        alert('Sucesso! Seu post foi enviado para a API.');
    })
    .catch(error => console.error('Erro na requisição:', error));
});