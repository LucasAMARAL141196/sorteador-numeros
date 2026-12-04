<h1 align="center">🎰 Sorteador de Números</h1>

<p align="center">
  Aplicação web que sorteia números aleatórios, sem repetição, dentro de um intervalo definido pelo usuário. Feita com HTML, CSS e JavaScript puro.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Projeto-Acad%C3%AAmico-blue?style=for-the-badge" alt="Projeto acadêmico">
</p>

🔗 **Acesse o projeto online:** [https://lucasamaral141196.github.io/sorteador-numeros/](https://lucasamaral141196.github.io/sorteador-numeros/)

---

## 📌 Sobre o projeto

O **Sorteador de Números** permite escolher **quantos números sortear** e o **intervalo** em que eles serão sorteados. Ao clicar em **Sortear**, a aplicação exibe os números escolhidos, sem repetir nenhum.

Foi desenvolvido durante o meu curso de **Análise e Desenvolvimento de Sistemas (ADS)** para praticar **lógica de programação**, **laços de repetição** e **manipulação do DOM**, sem frameworks ou bibliotecas.

## ✨ Funcionalidades

- 🔢 **Quantidade configurável** de números a sortear
- 📏 **Intervalo personalizado**, com os campos "Do número" e "Até o número"
- 🚫 **Sem repetição**: cada número sorteado aparece uma única vez
- ✅ **Validação do intervalo**: avisa quando o valor inicial não é menor que o final
- 🔄 **Botão Reiniciar** que limpa os campos e o resultado, com mudança de cor para indicar se está ativo
- 📱 **Layout adaptável**: a imagem lateral some em telas menores

## 🛠️ Tecnologias

- **HTML5**: estrutura semântica da página
- **CSS3**: Flexbox, gradientes, pseudo-elemento (`::before`), media query e classes no padrão **BEM**
- **JavaScript (ES6)**: manipulação do DOM, laços, arrays e funções
- **Google Fonts**: tipografia (Chakra Petch e Inter)

## 📂 Estrutura do projeto

```
sorteador-numeros/
├── img/
├── index.html
├── style.css
└── app.js
```

## 🚀 Como executar

Não é necessário instalar nada.

```bash
# 1. Clone o repositório
git clone https://github.com/LucasAMARAL141196/sorteador-numeros.git

# 2. Entre na pasta do projeto
cd sorteador-numeros
```

Depois, abra o arquivo `index.html` no navegador (clique duas vezes nele ou use a extensão *Live Server* do VS Code).

## 🧠 Como funciona o sorteio

1. O usuário informa a quantidade, o número inicial e o número final.
2. A função `sortear()` lê os valores e confere se o número inicial é menor que o final.
3. Para cada número pedido, a função `obterNumeroAleatorio()` gera um valor dentro do intervalo, usando a fórmula:

```javascript
Math.floor(Math.random() * (max - min + 1)) + min
```

4. Se o número já tiver sido sorteado (`includes`), um novo é gerado até sair um inédito.
5. Os números sorteados são exibidos na tela e o botão **Reiniciar** muda de aparência.

## 📚 Conceitos praticados

- Geração de números aleatórios com `Math.random()` e `Math.floor()`
- Laços de repetição (`for` e `while`)
- Arrays (`push`, `includes`)
- Funções reutilizáveis e retorno de valores
- Manipulação do DOM (`getElementById`, `value`, `innerHTML`, `classList`)
- Template strings
- Validação de dados do usuário
- Posicionamento e Flexbox
- Media queries para telas menores

## 🔮 Próximos passos

- [ ] Impedir que a quantidade de números seja maior que o tamanho do intervalo
- [ ] Validar campos vazios, zero e números negativos
- [ ] Remover o alerta "Tentando obter número inédito" a cada nova tentativa
- [ ] Corrigir o botão **Reiniciar**, que hoje só muda de aparência e continua clicável
- [ ] Usar o atributo `disabled` do HTML para desabilitar o botão de verdade
- [ ] Trocar `onclick` no HTML por `addEventListener` no JavaScript
- [ ] Associar cada `label` ao seu `input` (acessibilidade)
- [ ] Exibir mensagens de erro na própria página, em vez de `alert`
- [ ] Publicar a versão online com GitHub Pages

## 👨‍💻 Autor

**Lucas Gilson Amaral Santos**
Estudante de Análise e Desenvolvimento de Sistemas (Cursando)

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/lucas-amaral-08112b35a)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/LucasAMARAL141196)

---

<p align="center">Feito com 💙 e muito aprendizado durante a graduação.</p>
