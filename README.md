# 🛒 Lehinmanagement

Sistema web de gerenciamento e compra de produtos, com áreas específicas
para clientes, vendedores e administradores do sistema. Os clientes podem
consultar produtos disponibilizados pelos vendedores, realizar pedidos e
acompanhar seu histórico. O sistema também permite fazer uma simulação
de pagamento dos pedidos.

## 📑 Sumário

- 📖 Sobre o projeto
- ✨ Funcionalidades
- 🛠️ Tecnologias utilizadas
- 📋 Pré-requisitos
- ⚙️ Configuração do ambiente
- 🐳 Executando com Docker
- 💻 Executando sem Docker
- 🔑 Usuário administrador inicial
- 📜 Scripts disponíveis
- 📁 Estrutura do projeto
- ⚠️ Observações

## 📖 Sobre o projeto

O **LehinManagement** é uma aplicação web desenvolvida para conectar clientes e vendedores em um ambiente de gerenciamento, comercialização e aquisição de produtos.

O sistema possui três interfaces distintas, determinadas pelo papel (*role*) de cada usuário:

- **🛍️ Cliente:** permite consultar produtos disponibilizados pelos vendedores, realizar pedidos, acompanhar compras, avaliar produtos e gerenciar informações do próprio perfil.
- **🏪 Vendedor:** disponibiliza recursos para cadastrar, gerenciar e comercializar produtos, além de acompanhar pedidos e vendas recebidos.
- **🛡️ Administrador:** oferece ferramentas administrativas para monitorar e gerenciar produtos, usuários e atividades realizadas no sistema.

A aplicação também permite realizar uma **simulação de pagamento dos pedidos**, possibilitando acompanhar o fluxo de compra sem efetuar uma transação financeira real.

## ✨ Funcionalidades

### 🛍️ Cliente

- **📊 Dashboard**
  - Visualização da quantidade de pedidos feitos, pendentes, aceitos e negados.
  - Exibição do pedido mais recente e da categoria de produto mais solicitada.
  - Resumo dos gastos totais, médios, menores e maiores.

- **🛒 Produtos**
  - Listagem dos produtos disponíveis no sistema.
  - Pesquisa de produtos.
  - Filtros por critérios como preço, quantidade de vendas e avaliações.
  - Filtragem por categoria.
  - Visualização das informações e dos detalhes dos produtos.
  - Possibilidade de realizar pedidos de produtos disponíveis.

- **📦 Meus produtos**
  - Listagem dos produtos relacionados aos pedidos realizados pelo cliente.
  - Pesquisa de produtos.
  - Filtros por critérios como preço, quantidade em posse, favoritos e avaliação atribuída pelo cliente.
  - Filtragem por categoria.
  - Visualização das avaliações do cliente e da quantidade de pedidos por produto.
  - Consulta ao histórico de pedidos de cada produto, com opções de pesquisa e filtragem.
  - Acesso às informações adicionais dos produtos.
  - Possibilidade de avaliar e comentar produtos, além de removê-los da própria listagem.

- **📋 Meus pedidos**
  - Consulta dos pedidos realizados pelo cliente.
  - Resumo da quantidade de pedidos aprovados, pendentes, cancelados, rejeitados, não pagos e do total de pedidos.
  - Pesquisa e filtragem dos pedidos por categoria.
  - Visualização dos detalhes dos pedidos, incluindo seus respectivos status e histórico de datas, quantidades e valores.

- **⚙️ Menu → Configurações**
  - Visualização e edição das informações do perfil.
  - Alternância entre os temas claro e escuro do sistema.

### 🏪 Vendedor

- **📊 Dashboard**
  - Visualização da quantidade de vendas realizadas, pendentes, aprovadas e rejeitadas.
  - Resumo dos valores das vendas, incluindo faturamento total, médio, maior e menor.
  - Exibição da venda mais recente e da categoria de produto mais vendida.
  - Visualização da quantidade de pedidos realizados, pendentes, aceitos e negados pelo próprio vendedor.
  - Exibição do pedido mais recente e da categoria de produto mais solicitada.
  - Resumo dos gastos totais, médios, menores e maiores referentes aos pedidos realizados pelo vendedor.

- **🛒 Produtos**
  - Listagem dos produtos disponíveis no sistema, incluindo aqueles ofertados pelo próprio vendedor.
  - Pesquisa de produtos.
  - Filtros por critérios como preço, quantidade de vendas e avaliações.
  - Filtragem por categoria.
  - Visualização das informações e dos detalhes dos produtos.
  - Possibilidade de realizar pedidos de produtos que não sejam ofertados pelo próprio vendedor.
  - Possibilidade de editar as informações e remover produtos ofertados pelo próprio vendedor.
  - Abas para alternar entre os produtos ativos ofertados pelo próprio vendedor, os produtos ativos ofertados pelos demais vendedores e os produtos removidos por solicitação do vendedor responsável pela oferta.

- **📋 Pedidos**
  - Consulta dos pedidos realizados por outros clientes e vendedores do sistema.
  - Resumo da quantidade de pedidos aprovados, pendentes, cancelados, rejeitados, não pagos e do total de pedidos.
  - Pesquisa e filtragem dos pedidos por categoria.
  - Visualização dos detalhes dos pedidos, incluindo seus respectivos status, histórico de datas, quantidades e valores, além da identificação dos clientes ou vendedores responsáveis pelos pedidos.

- **📦 Meus produtos**
  - Listagem dos produtos relacionados aos pedidos realizados pelo próprio vendedor.
  - Pesquisa de produtos.
  - Filtros por critérios como preço, quantidade em posse, favoritos e avaliação atribuída pelo vendedor.
  - Filtragem por categoria.
  - Visualização das avaliações e da quantidade de pedidos por produto.
  - Consulta ao histórico de pedidos de cada produto, com opções de pesquisa e filtragem.
  - Acesso às informações adicionais dos produtos.
  - Possibilidade de avaliar e comentar produtos, além de removê-los da própria listagem.
  - Abas para alternar entre os produtos pedidos pelo próprio vendedor e os produtos ofertados por ele.

- **➕ Vender produto**
  - Formulário para cadastrar e disponibilizar novos produtos para venda no sistema.
  - Preenchimento das informações necessárias para a oferta, incluindo nome, categoria, preço, quantidade disponível em estoque e imagem do produto.
  - Envio de imagem preferencialmente no formato quadrado (proporção 1:1), nos formatos PNG, JPG ou JPEG.

- **🛍️ Meus pedidos**
  - Consulta dos pedidos realizados pelo próprio vendedor.
  - Resumo da quantidade de pedidos aprovados, pendentes, cancelados, rejeitados, não pagos e do total de pedidos.
  - Pesquisa e filtragem dos pedidos por categoria.
  - Visualização dos detalhes dos pedidos, incluindo seus respectivos status e histórico de datas, quantidades e valores.

- **⚙️ Menu → Configurações**
  - Visualização e edição das informações do perfil.
  - Alternância entre os temas claro e escuro do sistema.

### 🛡️ Administrador

- **📊 Dashboard**
  - Visualização da quantidade de clientes, vendedores e administradores cadastrados no sistema.
  - Exibição da renda média e das vendas diárias dos vendedores.
  - Identificação do produto e da categoria mais vendidos.
  - Visualização da quantidade de pedidos realizados por clientes e vendedores, incluindo pedidos feitos, pendentes, aceitos e negados.
  - Exibição do gasto médio e do produto mais solicitado por clientes e vendedores.

- **🛒 Produtos**
  - Listagem dos produtos disponíveis no sistema.
  - Pesquisa de produtos.
  - Filtros por critérios como preço, quantidade de vendas e avaliações.
  - Filtragem por categoria.
  - Visualização das informações e dos detalhes dos produtos.
  - Possibilidade de editar as informações e remover produtos ofertados pelos vendedores, mediante apresentação de uma justificativa para cada ação.
  - Abas para alternar entre os produtos ativos disponíveis no sistema e os produtos removidos pelo administrador.

- **👥 Usuários**
  - Listagem de todos os usuários cadastrados no sistema.
  - Pesquisa de usuários.
  - Filtros por critérios como quantidade de vendas, pedidos realizados e situação da conta (ativa ou desativada).
  - Filtragem por papel (*role*): cliente, vendedor ou administrador.
  - Visualização das informações individuais dos usuários.
  - Consulta ao histórico de atividades recentes de usuários específicos, incluindo pedidos, vendas, edições e remoções.
  - Possibilidade de desativar contas de usuários, mediante apresentação de uma justificativa para a decisão.

- **⚙️ Menu → Configurações**
  - Visualização e edição das informações do perfil.
  - Alternância entre os temas claro e escuro do sistema.

## 🛠️ Tecnologias utilizadas

| Tecnologia | Utilização |
| :---: | :--- |
| Next.js 16 | Framework da aplicação web |
| React 19 | Construção da interface |
| TypeScript | Tipagem estática |
| Prisma 7 | ORM e gerenciamento do acesso ao banco |
| PostgreSQL 17 | Banco de dados relacional |
| Better Auth | Autenticação |
| Docker | Containerização da aplicação e do banco |

O projeto também utiliza integrações configuráveis para autenticação com
Google, envio de e-mails com Resend e armazenamento de imagens com
Cloudinary.

## 📋 Pré-requisitos

### 🐳 Para executar com Docker

- Docker instalado.
- Docker Compose disponível pelo comando docker compose.
- Arquivo .env configurado.

Nesse modo, o container do PostgreSQL é iniciado pelo próprio Compose.

### 💻 Para executar sem Docker

- Node.js 22.
- npm.
- PostgreSQL 17 instalado e em execução.
- Banco de dados e usuário configurados de acordo com a
  DATABASE_URL.

## ⚙️ Configuração do ambiente

Na raiz do projeto, crie um arquivo .env com base no .env.example.

Exemplo de configuração:

### 🐘 PostgreSQL

```env
POSTGRES_USER=postgres
POSTGRES_PASSWORD=1234
POSTGRES_DB=lehinmanagement
```

### 🔌 Conexão utilizada quando a aplicação roda diretamente na máquina

```env
DATABASE_URL="postgresql://postgres:1234@localhost:5432/lehinmanagement"
```

### 🌐 Endereços da aplicação

```env
PC_APP_URL=http://localhost:3000
MOBILE_APP_URL=http://192.168.0.6:3000
NGROK_APP_URL=https://your-domain.ngrok-free.dev
```

### 🔗 URL selecionada para o ambiente atual

```env
APP_URL=${PC_APP_URL}
NEXT_PUBLIC_APP_URL=${APP_URL}
```

### 🔐 Better Auth

```env
BETTER_AUTH_URL=${APP_URL}
BETTER_AUTH_SECRET=
BETTER_AUTH_BASE_URL=${APP_URL}
```

### 🖥️ Ambiente

```env
NODE_ENV=development
```

### 🔑 Login com Google

```env
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

### 📧 Envio de e-mails

```env
RESEND_API_KEY=
```

### 🖼️ Cloudinary

```env
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

### 👤 Senha do administrador inicial

```env
ADMIN_PASSWORD=
```

## 📋 Variáveis de ambiente

| Variável | Descrição |
| :---: | :--- |
| `POSTGRES_USER` | Usuário do PostgreSQL. |
| `POSTGRES_PASSWORD` | Senha do usuário do PostgreSQL. |
| `POSTGRES_DB` | Nome do banco de dados. |
| `DATABASE_URL` | String de conexão utilizada pelo Prisma. |
| `PC_APP_URL` | Endereço da aplicação durante o desenvolvimento no computador. |
| `MOBILE_APP_URL` | Endereço utilizado para acessar a aplicação a partir de um dispositivo móvel na rede local. Ajuste o IP para o da máquina que executa o servidor. |
| `NGROK_APP_URL` | Endereço público disponibilizado pelo Ngrok, quando utilizado. |
| `APP_URL` | URL selecionada para o ambiente em execução. |
| `NEXT_PUBLIC_APP_URL` | URL pública da aplicação disponibilizada ao frontend. |
| `BETTER_AUTH_URL` | URL base utilizada pelo Better Auth. |
| `BETTER_AUTH_SECRET` | Segredo utilizado pelo Better Auth. |
| `BETTER_AUTH_BASE_URL` | URL base da autenticação. |
| `NODE_ENV` | Ambiente de execução do Node.js. |
| `GOOGLE_CLIENT_ID` | Credenciais para habilitar autenticação com Google. |
| `GOOGLE_CLIENT_SECRET` | Credenciais para habilitar autenticação com Google. |
| `RESEND_API_KEY` | Chave de API do Resend para envio de e-mails. |
| `CLOUDINARY_CLOUD_NAME` | Credenciais do Cloudinary para armazenamento de imagens. |
| `CLOUDINARY_API_KEY` | Credenciais do Cloudinary para armazenamento de imagens. |
| `CLOUDINARY_API_SECRET` | Credenciais do Cloudinary para armazenamento de imagens. |
| `ADMIN_PASSWORD` | Senha definida para a conta de administrador criada pelo seed. |

### 🔒 Gerando uma chave secreta

Gere um valor forte para `BETTER_AUTH_SECRET`. Por exemplo, em ambientes
que possuem OpenSSL:

```bash
openssl rand -base64 32
```

Copie o resultado para `BETTER_AUTH_SECRET`.

**Importante:** os valores apresentados são exemplos de desenvolvimento.
Não utilize senhas fracas ou credenciais de exemplo em produção. Não
compartilhe nem envie o arquivo `.env` ao repositório. Mantenha o
`.env.example` sem segredos reais.

**Atenção à `DATABASE_URL`:** quando a aplicação é executada
diretamente na máquina, o host normalmente é `localhost`. Quando a
aplicação é executada dentro do Docker Compose, ela deve utilizar o
nome do serviço do banco (`database`) como host. O
`docker-compose.yml` do projeto deve fornecer essa URL ao container da
aplicação. Não use `localhost` para tentar acessar o container do
PostgreSQL a partir de outro container.

## 🐳 Executando com Docker

O Docker Compose é responsável por iniciar os serviços da aplicação e do
PostgreSQL.

### 1. 📥 Clone o repositório

```bash
git clone https://github.com/Leony76/projeto-lehinmanagement
cd projeto-lehinmanagement
```

### 2. ⚙️ Configure as variáveis de ambiente

Crie o arquivo `.env` na raiz do projeto e preencha as variáveis
necessárias, conforme a seção **Configuração do ambiente**.

Confira especialmente:

- Credenciais do PostgreSQL.
- `BETTER_AUTH_SECRET`.
- `ADMIN_PASSWORD`.
- Credenciais externas, caso utilize Google, Resend ou Cloudinary.

### 3. 🏗️ Construa e inicie os containers

```bash
docker compose up -d --build
```

O Compose inicia o PostgreSQL e a aplicação. O serviço da aplicação
aguarda o banco ficar saudável e, durante a inicialização, aplica as
migrations e executa o seed configurado no projeto.

### 4. 🌐 Acesse a aplicação

Abra no navegador:

http://localhost:3000

### 5. 📊 Consulte os logs

Para acompanhar os logs da aplicação:

```bash
docker compose logs -f app
```

Para verificar os containers em execução:

```bash
docker compose ps
```

### 6. 🛑 Parar a aplicação

```bash
docker compose down
```

Esse comando encerra e remove os containers, mas preserva o volume de
dados do PostgreSQL.

**Atenção:** evite `docker compose down -v` se quiser preservar os
dados do banco. A opção `-v` também remove os volumes associados e
pode apagar os dados persistidos.

### 🧰 Comandos úteis

```bash
docker compose up -d --build      # Constrói as imagens e inicia os serviços em segundo plano.

docker compose ps                 # Lista os serviços e seus estados.

docker compose logs -f app        # Acompanha os logs da aplicação.

docker compose logs -f database   # Acompanha os logs do PostgreSQL.

docker compose exec app sh        # Abre um terminal dentro do container da aplicação.

docker compose down               # Para e remove os containers, preservando os volumes.
```

## 💻 Executando sem Docker

Para executar a aplicação diretamente na máquina, o PostgreSQL deve
estar instalado e em execução.

### 1. 📥 Clone o repositório

```bash
git clone https://github.com/Leony76/projeto-lehinmanagement
cd projeto-lehinmanagement
```

### 2. 🐘 Configure o PostgreSQL

Crie um banco de dados chamado `lehinmanagement` e configure um usuário
e uma senha compatíveis com os valores definidos no `.env`.

Exemplo de URL local:

```env
DATABASE_URL="postgresql://postgres:1234@localhost:5432/lehinmanagement"
```

Se utilizar credenciais diferentes, atualize a URL.

### 3. ⚙️ Configure as variáveis de ambiente

Crie o arquivo `.env` na raiz do projeto e preencha as variáveis
necessárias.

Para execução local, mantenha a URL do PostgreSQL apontando para
`localhost`, conforme o exemplo acima.

### 4. 📦 Instale as dependências

```bash
npm ci
```

O comando utiliza o `package-lock.json` para instalar as dependências
nas versões registradas no projeto.

### 5. 🔧 Gere o Prisma Client

```bash
npx prisma generate
```

### 6. 🗄️ Execute as migrations

```bash
npx prisma migrate deploy
```

Esse comando aplica as migrations existentes no banco de dados.

### 7. 🌱 Execute o seed

```bash
npx prisma db seed
```

O seed configura os dados iniciais previstos pelo projeto, incluindo a
conta de administrador.

### 8. 🚀 Inicie o servidor de desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em:

http://localhost:3000

### 9. 🧰 Outros comandos

Para gerar uma nova migration durante o desenvolvimento do banco:

```bash
npx prisma migrate dev --name nome_da_migration
```

Para gerar novamente o Prisma Client após alterações no schema:

```bash
npx prisma generate
```

## 👤 Usuário administrador inicial

O projeto possui um seed para configurar a conta inicial de
administrador.

A senha é obtida da variável:

```env
ADMIN_PASSWORD=sua_senha
```

O seed deve ser executado após a configuração da conexão com o banco e a
aplicação das migrations:

```bash
npx prisma migrate deploy
npx prisma db seed
```

No Docker Compose, essas etapas são executadas durante a inicialização
do serviço da aplicação, conforme o comando configurado no Compose.

## 📜 Scripts disponíveis

| Script | Comando | Descrição |
| :--- | :---: | :--- |
| dev | `npm run dev` | Inicia o servidor de desenvolvimento Next.js. |
| build | `npm run build` | Gera a versão de produção da aplicação. |
| start | `npm run start` | Inicia a aplicação em modo de produção. |
| lint | `npm run lint` | Executa a verificação estática de código configurada no projeto. |

## 📁 Estrutura do projeto

Estrutura principal dos diretórios e arquivos:

```text
projeto-lehinmanagement/
├── prisma/
│   ├── migrations/       # Histórico de migrations
│   └── schema.prisma     # Modelos e configuração do Prisma
├── public/               # Arquivos estáticos
├── src/                  # Código-fonte da aplicação
├── .dockerignore         # Arquivos ignorados no contexto Docker
├── .env                  # Variáveis locais (não versionar)
├── .env.example          # Exemplo de variáveis de ambiente
├── Dockerfile            # Construção da imagem da aplicação
├── docker-compose.yml    # Serviços da aplicação e PostgreSQL
├── next.config.ts        # Configuração do Next.js
├── package.json          # Dependências e scripts
├── package-lock.json     # Versões travadas das dependências
└── prisma.config.ts      # Configuração do Prisma
```

## ⚠️ Observações

- O projeto utiliza migrations do Prisma para versionar a estrutura do
  banco de dados.
- O volume do PostgreSQL no Docker Compose permite persistir os dados
  mesmo quando os containers são removidos sem a opção `-v`.
- Para acessar a aplicação por um celular na mesma rede, ajuste
  `MOBILE_APP_URL` e utilize o endereço IP local da máquina que
  executa o servidor. Verifique também se o firewall permite a
  conexão.
- As integrações Google, Resend e Cloudinary dependem de credenciais
  próprias e só estarão disponíveis quando configuradas.
- A funcionalidade de pagamento descrita neste README é uma simulação
  realizada no sistema, não uma confirmação de cobrança ou
  transferência financeira real.
- Antes de publicar o projeto em produção, revise todas as variáveis
  de ambiente, segredos, URLs permitidas e credenciais.

## 👨‍💻 Autor

### Leony Leandro Barros

Projeto desenvolvido para fins de estudo e prática de desenvolvimento web full stack.
