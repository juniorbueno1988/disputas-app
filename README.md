# 📌 Sistema de Gestão de Disputas – React + Vite + Bootstrap

Este projeto é um sistema simples para visualização e gerenciamento de **disputas**, desenvolvido com **React**, **Vite** e **Bootstrap**.  
A aplicação foi criada para fins de estudo e demonstração prática de componentes, filtros e ações sobre itens de uma lista.

## 🚀 Tecnologias utilizadas

- React (via Vite)
- Vite – ambiente leve e rápido de desenvolvimento
- Bootstrap 5 – estilização rápida e responsiva
- React Hooks (useState, useEffect)
- Componentização organizada

## 📂 Estrutura do Projeto

```
meu-projeto/
│
├── src/
│   ├── components/
│   │   ├── DisputeList.jsx
│   │   └── Filters.jsx
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│
├── public/
│
├── package.json
└── README.md
```

## 🧩 Funcionalidades

### ✔ Lista de Disputas  
Exibe os casos carregados no sistema com informações básicas (ID, tipo, data, prestador, status).

### ✔ Filtros  
O usuário pode filtrar disputas por:
- Tipo
- Data
- Prestador

### ✔ Ações  
Cada disputa possui botões:
- Aprovar
- Negar
- Parcial

Cada ação altera o status da disputa em tempo real.

### ✔ Histórico do Caso  
Ao clicar no botão, exibe o histórico daquela disputa (datas e eventos).

## ▶ Como rodar o projeto

### 1. Instale as dependências
```
npm install
```

### 2. Rode o projeto em modo desenvolvimento
```
npm run dev
```

### 3. Acesse no navegador:
```
http://localhost:5173
```

## 🛠 Como editar

- src/components/ → Componentes da interface  
- App.jsx → Lógica principal de estado e filtros  
- index.css → Estilos adicionais  

## 📌 Objetivo do projeto

Este projeto demonstra:
- Como criar uma aplicação React do zero com Vite  
- Como usar Bootstrap no React  
- Como aplicar filtros em listas  
- Como gerenciar estados mais complexos  
- Como estruturar uma aplicação front-end limpa e organizada  

## 📄 Licença
Projeto feito para um freelancer.
