# 📝 Posting Page - Simulação de Blog com API

Este projeto é a solução para o **Projeto de Certificação 2** do curso **Start Dev SENAI**. Trata-se de uma página dinâmica que simula a criação de postagens em uma rede social, utilizando a integração completa entre HTML, CSS e JavaScript para consumir uma API externa.

> 🚀 **Confira o projeto online:** [https://posting-page-self.vercel.app/](https://posting-page.vercel.app/)

---

## 📸 Screenshots da Aplicação

Formulário <img width="1177" height="998" alt="image" src="https://github.com/user-attachments/assets/3e6a87e5-966b-4cd9-b3e5-8599bdc5a2de" />

Resultado <img width="1177" height="998" alt="image" src="https://github.com/user-attachments/assets/da4303b7-79c5-4d6a-b7be-cf7def770b97" />


---

## 🚀 Tecnologias e Conceitos Aplicados

- **Integração com API (Fetch API)**: Realização de requisições assíncronas utilizando o método `POST` para a API JSONPlaceholder.
- **Manipulação do DOM**: Uso de seletores (`querySelector`) e eventos (`addEventListener`) para capturar dados e renderizar conteúdos dinamicamente.
- **Tratamento de Dados**: Conversão de objetos JavaScript para o formato JSON através de `JSON.stringify()`.
- **HTML5 Semântico**: Estruturação de formulários e áreas de conteúdo utilizando tags apropriadas para SEO e acessibilidade.
- **CSS3 Moderno**: Layout focado em experiência do usuário com feedback visual nos campos e botões.

---

## 🌟 Funcionalidades Detalhadas

- **Prevenção de Comportamento Padrão**: Implementação de `event.preventDefault()` para garantir que a página não recarregue ao enviar o post.
- **Comunicação Assíncrona**: Envio de título e corpo da mensagem para o endpoint `https://jsonplaceholder.typicode.com/posts`.
- **Feedback em Tempo Real**: Renderização imediata dos dados retornados pela API nos elementos `<h2>` (título) e `<p>` (conteúdo) identificados por IDs únicos.
- **Limpeza Automática**: Reset dos campos do formulário após a confirmação do envio bem-sucedido.

---

## 📂 Como executar o projeto

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/jvaribeiro/posting--page.git
   ```
2. Abra o projeto
- Navegue até a pasta do projeto e abra o arquivo index.html em seu navegador.

---

👤 Autor
Desenvolvido por João Vitor Alexandre Ribeiro.

Projeto concluído com foco em integração de sistemas e manipulação dinâmica de dados via Front-end.
