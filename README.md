# 🎓 MeusProdutos

Projeto para validar conceitos referente à trilha de formação front-end reeskiling (NEXT.js)

---

## 🏃 Como executar o projeto

#### 1. Entre no diretório do projeto:

```bash
  cd catalog-produtos-app
```

#### 2. Instale todas as dependências:

```bash
  npm install
```

#### 3. Execute a aplicação:

```bash
  npm run dev
```

Acesse a URL [http://localhost:3000](http://localhost:3000) para executar a aplicação

---

## 🧪 Explicações

#### 1. Página Detalhe do Item SSR ou ISR

Foi utilizado ISR para carregar os detalhes do item, não é necessário que ocorra uma requisição a cada acesso à página de detalhes, os dados não são privados e nem tão dinãmicos. Portanto, pode-se utilizar cache temporário com revalidação de dados a cada período de tempo definido pelo revalidate.

#### 2. Estilização

Foi utilizado CSS Modules, pois não houve a necessidade de criar estilos dinâmicos, ou seja, definição de estilos baseado em reatividade de dados, por exemplo. Mantendo a definição de estilos e componentes de forma separada.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
