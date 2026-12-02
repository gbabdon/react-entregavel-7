# GitHub Explorer

Projeto final de React (entrega parcial). O app busca perfis do GitHub usando a API pública deles.

Link do repositório: _(colocar aqui o link do GitHub)_

## Como rodar

```bash
npm install
npm run dev
```

## Escopo do projeto

Ideia: um app para explorar perfis do GitHub.

**Já feito nesta entrega**
- Estrutura de pastas e Layout (Header, Footer e Outlet)
- 3 páginas ligadas no menu: Home, Buscar e Sobre
- Chamada da API em `services/api.js`, usada na página Buscar
- Componentes `Button` e `Card` com Tailwind
- Tema claro/escuro com Context API, salvo no `localStorage`

**Para as próximas entregas**
- Listar os repositórios do usuário
- Página de detalhes de um repositório
- Favoritos
- Deploy

## Estrutura de pastas

```
src/
  components/   peças reutilizáveis (Button, Card, Header, Footer, Layout)
  pages/        uma por rota (Home, Buscar, Sobre)
  services/     chamadas de API (api.js)
  contexts/     Context API (ThemeContext)
  hooks/        hooks próprios (useTheme)
```

## Parte 4 - Reflexão

**Qual a importância de separar as páginas (`pages`) dos componentes reutilizáveis (`components`) e da lógica de API (`services`) em um projeto React que está crescendo?**

Cada pasta tem uma responsabilidade. As `pages` montam uma tela inteira de uma rota, os `components` são peças pequenas que podem ser usadas em várias telas (como o `Button` e o `Card`), e os `services` concentram o `fetch`. Quando o projeto cresce, isso traz algumas vantagens:

- **Fácil de achar as coisas:** se a tela da busca tem um problema, vamos em `pages/Buscar.jsx`. Se é a chamada da API, vamos em `services/api.js`.
- **Reuso:** o `Card` é escrito uma vez e usado em todas as páginas, sem copiar e colar. Mudar o visual dele muda o app inteiro.
- **Manutenção:** se a URL da API mudar, alteramos um arquivo só, e as páginas nem ficam sabendo. Sem a separação, o `fetch` ficaria espalhado por vários componentes.
- **Arquivos menores:** o componente não vira um arquivo gigante que mistura tela, estilo e requisição, o que facilita ler, testar e trabalhar em dupla sem conflito.
