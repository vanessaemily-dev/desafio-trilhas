# Programa Trilhas - Formulário de Inscrição

## 1. Sobre o projeto

Formulário de inscrição estático para o Programa Trilhas (Desafio 2: Formulário com Validação), construído com HTML, CSS e JavaScript puro, com máscaras de entrada e validação no cliente.
Formulário de inscrição estático para o Programa Trilhas, construído com HTML, CSS e JavaScript puro, com máscaras de entrada e validação completa no cliente.

## 2. Estrutura de arquivos

```text
.
├── index.html
├── index.js
├── README.md
├── Styles/
│   └── index.css
└── Assets/
    ├── ErrorMsg.png
    ├── IconArrow.png
    ├── image.png
    └── image1.png
```

## 3. Como executar localmente

Por ser um projeto 100% estático (sem dependências externas ou backend), basta abrir o arquivo `index.html` diretamente em qualquer navegador moderno (Chrome, Firefox, Edge ou Safari) ou utilizar uma extensão como o Live Server no VS Code.

## 4. Funcionalidades e validações

- **Validação customizada (`novalidate`)**: desativa os balões nativos do navegador e exibe mensagens específicas com ícone de alerta logo abaixo de cada campo, tanto ao sair do campo (`blur`) quanto no envio (`submit`).
Por ser um projeto 100% estático (sem dependências externas ou backend), basta abrir o arquivo `index.html` diretamente em qualquer navegador moderno (Chrome, Firefox, Edge ou Safari) ou usar uma extensão como o Live Server no VS Code.

## 4. Funcionalidades e validações

- **Validação customizada (`novalidate`)**: desativa os balões nativos do navegador e exibe mensagens específicas por campo diretamente na tela.
- **Nome completo**: campo obrigatório.
- **Data de nascimento**: verifica se a data informada é válida (existente no calendário) e não é futura.
- **CPF**: máscara automática (`000.000.000-00`), validação de 11 dígitos, bloqueio de sequências repetidas (ex.: `111.111.111-11`) e cálculo dos dois dígitos verificadores.
- **Sexo**: seleção obrigatória.
- **E-mail**: validação de formato com expressão regular (ex.: `nome@email.com`).
- **Telefone**: máscara automática (`(00) 0000-0000` / `(00) 00000-0000`) e validação de 10 ou 11 dígitos com a mensagem `"Insira um número de telefone válido"`.
- **Termos e Condições**: validação de aceite com mensagem de erro exibida na tela.
- **Layout responsivo**: estrutura em duas colunas no desktop e coluna única em telas menores.

## 5. Tecnologias utilizadas

- **HTML5**
- **CSS3**
- **JavaScript (ES6+)**
