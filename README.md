# Match Adoção --- Frontend

Interface web do sistema **Match Adoção**, desenvolvida para permitir
que instituições gerenciem animais disponíveis para adoção e que pessoas
interessadas encontrem animais e acompanhem suas solicitações.

O frontend consome a API REST do projeto backend para autenticação e
operações com os dados.

## Tecnologias utilizadas

-   **React** --- construção da interface por componentes.
-   **TypeScript** --- tipagem estática.
-   **Vite** --- servidor de desenvolvimento e ferramenta de build.
-   **TanStack Start / TanStack Router** --- estrutura da aplicação e
    roteamento.
-   **TanStack Query** --- gerenciamento de consultas e estado
    assíncrono relacionado à API.
-   **Tailwind CSS** --- estilização.
-   **Lucide** --- ícones da interface.

## Funcionalidades

-   Login de usuários.
-   Cadastro de adotantes.
-   Visualização e listagem de animais.
-   Cadastro de animais por instituições.
-   Visualização de instituições.
-   Criação e acompanhamento de solicitações de adoção.
-   Visualização e atualização do status das solicitações, conforme o
    perfil e as permissões.
-   Gerenciamento de usuários vinculados à instituição, conforme as
    permissões implementadas.
-   Integração com a API backend por meio de serviços HTTP.

## Organização do projeto

A estrutura principal do frontend é organizada da seguinte forma:

``` text
.
├── public/                  # Arquivos públicos e estáticos
├── src/
│   ├── components/          # Componentes reutilizáveis da interface
│   ├── hooks/               # Hooks personalizados, quando utilizados
│   ├── lib/                 # Funções auxiliares e configurações compartilhadas
│   ├── mocks/               # Dados simulados para desenvolvimento
│   ├── routes/              # Páginas e rotas da aplicação
│   ├── services/            # Comunicação com a API backend
│   ├── test/                # Testes do frontend
│   ├── types/               # Interfaces e tipos TypeScript
│   ├── styles.css           # Estilos globais
│   └── routeTree.gen.ts     # Árvore de rotas gerada pelo TanStack
├── .env.example             # Exemplo das variáveis de ambiente
├── package.json             # Dependências e scripts
├── vite.config.ts           # Configuração do Vite
└── tsconfig.json            # Configuração do TypeScript
```

### Principais pastas

-   **components:** contém elementos reutilizáveis, como cabeçalho,
    cartões de animais, diálogos e componentes de status.
-   **routes:** contém as páginas acessadas pelas URLs da aplicação.
-   **services:** concentra as chamadas HTTP para os endpoints do
    backend.
-   **types:** define os tipos e interfaces utilizados para representar
    os dados.
-   **lib:** reúne funções auxiliares e configurações compartilhadas.
-   **mocks:** contém dados simulados que podem ser utilizados durante o
    desenvolvimento.
-   **test:** contém testes automatizados do frontend.

## Requisitos

Antes de executar o projeto, tenha instalado:

-   Node.js e npm.
-   O backend do Match Adoção configurado e disponível para integração.

## Configuração do ambiente

1.  Clone o repositório e entre na pasta do frontend:

    ``` bash
    git clone <URL_DO_REPOSITORIO>
    cd match-adocao-frontend
    ```

2.  Instale as dependências:

    ``` bash
    npm install
    ```

3.  Crie um arquivo `.env` na raiz do frontend, utilizando
    `.env.example` como referência:

    ``` env
    VITE_API_URL=http://localhost:3000
    VITE_USE_MOCKS=false
    ```

    -   `VITE_API_URL`: endereço base da API backend.
    -   `VITE_USE_MOCKS`: controla o uso de dados simulados. Utilize
        `false` para trabalhar com o backend real.

    Ajuste a URL caso o backend esteja sendo executado em outro
    endereço. Variáveis com prefixo `VITE_` ficam disponíveis no código
    do frontend; não coloque senhas, tokens secretos ou credenciais
    privadas nelas.

## Executando em desenvolvimento

Inicie o frontend:

``` bash
npm run dev
```

No ambiente de desenvolvimento do projeto, a aplicação é disponibilizada
em:

<http://localhost:8080>

Se a porta estiver ocupada ou a configuração do Vite tiver sido
alterada, utilize o endereço informado no terminal.

## Executando o sistema completo

O frontend depende do backend para autenticação e acesso aos dados
reais.

Abra dois terminais:

**Terminal 1 --- Backend**

``` bash
cd caminho/para/daw2
npm run dev
```

**Terminal 2 --- Frontend**

``` bash
cd caminho/para/match-adocao-frontend
npm run dev
```

Com os dois serviços em execução, acesse <http://localhost:8080>.

Confirme também que o PostgreSQL está ativo e que o backend está
conectado ao banco de dados.

## Páginas e rotas

As páginas principais incluem:

  Rota                      Finalidade
  ------------------------- ---------------------------------
  `/`                       Página inicial
  `/login`                  Login
  `/animais`                Listagem de animais
  `/cadastrar-animal`       Cadastro de animal
  `/cadastro-adotante`      Cadastro de adotante
  `/instituicoes`           Listagem de instituições
  `/solicitacoes`           Acompanhamento de solicitações
  `/usuarios-instituicao`   Área de usuários da instituição

O acesso a determinadas páginas e ações depende do perfil autenticado.

## Integração com o backend

As chamadas à API são organizadas na pasta `src/services/`. A
configuração de comunicação utiliza `VITE_API_URL`.

O cliente HTTP centraliza aspectos comuns das requisições, incluindo o
envio do token de autenticação armazenado na sessão. As respostas e os
dados recebidos são representados por tipos TypeScript definidos em
`src/types/`.

## Dados simulados

A pasta `src/mocks/` contém dados de exemplo para desenvolvimento. Para
utilizar a API real, configure:

``` env
VITE_USE_MOCKS=false
```

## Build de produção

Para gerar a versão de produção:

``` bash
npm run build
```

O projeto utiliza Vite e a configuração do TanStack Start para gerar os
artefatos de build.

Para testar localmente a versão gerada, utilize:

``` bash
npx vite preview
```

O endereço de preview será informado pelo terminal.

## Observações

-   O backend precisa estar em execução para que as funcionalidades que
    dependem da API funcionem.
-   Não versione o arquivo `.env`; mantenha apenas o `.env.example` com
    valores de exemplo.
-   Não coloque segredos no frontend. Tudo que estiver em variáveis
    `VITE_` pode ser incluído no código entregue ao navegador.
-   `node_modules/`, `.output/` e outros artefatos de build são gerados
    localmente e não precisam ser versionados.