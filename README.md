# HDPA Mobile

Aplicativo de preparação para vestibulares, com questões organizadas por exame e conteúdo, autenticação e acompanhamento de desempenho. O repositório contém o aplicativo móvel (Expo/React Native) e uma API (Node.js/Express) que consulta um banco PostgreSQL.

## Estrutura

```text
backend/                 API Express e acesso ao PostgreSQL
frontend/hdpa-mobile/     Aplicativo Expo para Android, iOS e Web
```

O app inclui telas para ENEM, USP, Unicamp, Unesp, PUC-Campinas, banco de questões e desempenho. As questões são agrupadas a partir das alternativas retornadas pela API.

## Requisitos

- Node.js e npm
- PostgreSQL acessível pela API
- Expo Go ou um dispositivo/emulador compatível para executar o app

## Configuração e execução

### API

No diretório `backend`, crie um arquivo `.env` com as credenciais do PostgreSQL e a chave JWT:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=nome_do_banco
DB_USER=usuario
DB_PASSWORD=senha
CHAVE_JWT=uma_chave_secreta
```

Instale as dependências e inicie a API:

```bash
cd backend
npm install
node app.js
```

A API inicia na porta `3000` (`http://localhost:3000`). O banco precisa disponibilizar as tabelas/views usadas pelo projeto, incluindo `cliente` para login e `por_vestibular` para listar questões.

### Aplicativo móvel

Em outro terminal:

```bash
cd frontend/hdpa-mobile
npm install
npm start
```

Atalhos disponíveis:

```bash
npm run android
npm run ios
npm run web
```

Use o terminal do Expo para abrir o app em um dispositivo ou emulador. A URL base da API está definida em `src/constants/config.js`; por padrão, aponta para o serviço hospedado em `https://projeto-hdpa-2.onrender.com`. Para usar uma API local, ajuste essa configuração conforme o endereço acessível pelo dispositivo.

## Rotas da API

| Método | Rota | Descrição |
| --- | --- | --- |
| `POST` | `/auth/login` | Autentica com `email` e `password` e retorna um token. |
| `GET` | `/porVest` | Lista questões da base; protegida por token. |
| `GET` | `/selectView` | Rota de seleção de questões; protegida por token. |

## Materiais

O diretório `frontend/hdpa-mobile/assets` contém recursos visuais e materiais de apoio, incluindo `MANUAL DO USUÁRIO.pdf` e `SIMULADOS.pdf`.

## Observações

- A API usa variáveis de ambiente para conexão com PostgreSQL. Não versionar credenciais reais.
- O script `test` do backend ainda não está configurado com uma suíte de testes.
