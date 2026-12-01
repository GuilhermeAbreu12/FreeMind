
# FreeMind

**Organize seus projetos. Centralize suas informações. Tenha mais controle sobre sua rotina.**

O FreeMind é uma plataforma de gerenciamento desenvolvida para programadores e profissionais autônomos que precisam administrar múltiplos projetos, clientes, prazos e informações em um único lugar.

A proposta é simplificar a rotina desses profissionais, reduzindo a desorganização e facilitando o acompanhamento de cada projeto, desde o planejamento até a entrega.

## Funcionalidades

- **Dashboard:** visão geral dos projetos, atividades e informações importantes.
- **Gerenciamento de projetos:** cadastro, edição e acompanhamento de projetos.
- **Gerenciamento de clientes:** centralização das informações e dos contatos dos clientes.
- **Agenda:** organização de compromissos e prazos relacionados aos projetos.
- **Financeiro:** acompanhamento dos valores e informações financeiras dos projetos.
- **Configurações:** personalização de opções e tabelas utilizadas na plataforma.

> Algumas funcionalidades ainda estão em desenvolvimento e podem sofrer alterações.

## Tecnologias utilizadas

- React.js
- JavaScript
- CSS Modules
- Supabase
- PostgreSQL

## Organização do projeto

O projeto utiliza uma organização baseada em funcionalidades (*feature-based architecture*), separando páginas, componentes e recursos de acordo com suas respectivas responsabilidades.

Os estilos são organizados utilizando CSS Modules, evitando conflitos entre componentes.

## Padrões de desenvolvimento

| Elemento | Convenção |
|---|---|
| Arquivos | `kebab-case` |
| Componentes React | `PascalCase` |
| Funções | `camelCase` |
| Variáveis | `camelCase` |
| Constantes | `UPPERCASE` |

## Como executar o projeto

### Pré-requisitos

- Node.js
- npm
- Uma conta no Supabase

### Instalação

1. Clone o repositório:

   ```bash
   git clone URL_DO_REPOSITORIO
   ```

2. Entre na pasta do projeto:

   ```bash
   cd FreeMind
   ```

3. Instale as dependências:

   ```bash
   npm install
   ```

4. Configure as variáveis de ambiente em um arquivo `.env`, conforme as exigências da aplicação.

5. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

## Demonstração da interface

### Dashboard
Visão geral dos projetos, indicadores mensais e próximos prazos.

![Dashboard](docs/images/dashboard.png)

### Agenda
Calendário para acompanhamento de compromissos e prazos.

![Agenda](docs/images/calendar.png)

### Projetos
Gerenciamento dos projetos, incluindo clientes, status e datas de entrega.

![Projetos](docs/images/projects.png)

### Clientes
Centralização das informações e dos contatos dos clientes.

![Clientes](docs/images/clients.png)

### Financeiro
Acompanhamento do faturamento e dos valores associados aos projetos.

![Financeiro](docs/images/finance.png)

### Configurações
Personalização dos tipos de projetos, status e preços por funcionalidade.

![Configurações](docs/images/project-settings.png)



## Roadmap

- [ ] Aprimorar a responsividade da agenda.
- [ ] Implementar um sistema de cadastro de funcionalidades utilizando tags.
- [ ] Expandir os recursos de gerenciamento financeiro.
- [ ] Aprimorar a experiência de gerenciamento de projetos e clientes.

---

Desenvolvido como projeto acadêmico de Desenvolvimento de Sistemas.
