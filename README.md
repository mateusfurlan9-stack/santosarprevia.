# Santos Ar Condicionado

## Abrir no VS Code

Extraia o ZIP e abra a pasta `santos-ar-condicionado` no VS Code. O projeto usa Node.js 22.12 ou superior.

No terminal do VS Code, dentro da pasta que contém o `package.json`, execute:

```sh
npm ci
npm run dev
```

Abra a URL indicada no terminal. Use `npm run build` para gerar a pasta `dist` e `npm run preview` para testar o build.

## GitHub e Vercel

Envie os arquivos do projeto ao GitHub. Inclua `package-lock.json`, `vercel.json` e `.gitignore`. As pastas `node_modules` e `dist` são geradas localmente e o Git as ignora.

Na Vercel, a configuração usa o preset **Vite**, o comando `npm run build` e a saída `dist`. Envie o conteúdo da pasta `santos-ar-condicionado` para a raiz do repositório. Com o `package.json` na raiz do GitHub, use a **Root Directory** padrão (`.`) na Vercel.

Em um projeto que já existe na Vercel, confira essas configurações antes de publicar novamente em **Deployments**.
