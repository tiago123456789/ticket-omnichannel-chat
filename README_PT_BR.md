## Chat de Tickets Omnichannel
[🇺🇸 Versão em Inglês](README.md)


- O aplicativo é um chat de tickets omnichannel que permite monitorar todos os tickets da sua empresa em um só lugar.

## Funcionalidades

- Chatbot de IA para responder aos tickets
  - Permite redirecionar para agente humano. PS: usando ferramenta do ChatGPT
  - Permite finalizar o ticket apenas dizendo "close ticket". PS: usando ferramenta do ChatGPT
- Permite ao agente parar o chatbot de IA e iniciar o suporte ao usuário
- Lista de tickets em fila, inicializados e concluídos
- Permite ao agente enviar mensagem ao usuário
- Integração com 4 plataformas:
  - Whatsapp
  - Telegram
  - Facebook
  - Discord


## Pilha Tecnológica

- Node.js(>=v20.0.0)
- Typescript
- Next.js
- Vercel functions(Next.js backend)
- Supabase(Database and realtime features)
- ChatGPT(Open AI)
- Tailwind CSS
- Shadcn UI
- N8n(Automation)
    - Integração Instagram
    - Integração Whatsapp
    - Integração Telegram
    - Integração Discord
- Ferramentas Extras
    - Ngrok


## Como executar localmente

- Clone o repositório
- Instale as dependências usando o comando `pnpm install`
- Crie um arquivo .env baseado no env.example
- Execute o aplicativo usando o comando `pnpm run dev`


## Variáveis de Ambiente
```txt
SUPABASE_SERVICE_ROLE_KEY= // Chave de função de serviço do Supabase
NEXT_PUBLIC_SUPABASE_URL= // URL do Supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY= // Chave anônima do Supabase
USER_EMAIL= // Email/Nome de usuário para login no Supabase. Por exemplo: admin
USER_PASSWORD= // Senha para login no Supabase. Por exemplo: admin
JWT_SECRET= // Segredo para gerar JWT. PS: valor de string aleatória

WEBHOOK_SEND_MESSAGE= // Webhook para enviar mensagem ao usuário. PS: webhook do N8N,
mais especificamente: obtenha o link do webhook da automação N8N chamada "TicketOmnichannelChat___Process_message_agent_sent"
API_KEY_NEW_EVENT= // Chave da API para criar um novo evento. PS: defina o mesmo valor da variável de ambiente API_KEY_NEW_EVENT da automação N8N chamada "TicketOmnichannelChat___Process_message_agent_sent"
API_KEY_MARK_INACTIVE_DONE= // Chave da API para marcar um ticket como inativo ou concluído. PS:
Quando você criar um agendador para chamar o link para marcar o ticket como concluído, você precisa definir um cabeçalho chamado 'x-api-key' com o valor da variável de ambiente API_KEY_MARK_INACTIVE_DONE
```

## Como executar em produção

- Configure o repositório para implantar no Vercel
- Configure o Supabase para implantar o banco de dados
- Defina as variáveis de ambiente no projeto Vercel
- Configure todas as automações N8N em uma instância auto-hospedada do N8N. PS: você precisa de uma instância auto-hospedada do N8N, porque usei nós da comunidade e a nuvem N8N não os suporta.
- Execute o comando `pnpm run migrate` para executar as migrações no banco de dados e criar as tabelas: *tickets* e *messages*
- Crie uma política para permitir que o usuário anônimo selecione a tabela tickets e messages.
- Crie uma política para permitir que o usuário de função de serviço execute todas as ações nas tabelas *tickets* e *messages*
- Configure todas as automações N8N em uma instância auto-hospedada do N8N. PS: você precisa de uma instância auto-hospedada do N8N, porque usei nós da comunidade e a nuvem N8N não os suporta.

### N8N
- TicketOmnichannelChat - Base de conhecimento. PS: gere a base de conhecimento e salve no banco de dados Supabase.
- TicketOmnichannelChat - Finalizar o ticket. PS: finalize o ticket quando o agente disser "close ticket".
- TicketOmnichannelChat - Transferir para o agente humano. PS: transfira o ticket para o agente humano.
- Integração Instagram
- Integração Whatsapp.
- Integração Telegram
- Integração Discord. PS: você precisa instalar https://www.npmjs.com/package/n8n-nodes-discord-dnd para usar a integração Discord


## Arquitetura do App
![Arquitetura do App](architecture_pt_br.png.png)

## Precisa de ajuda?

- Se precisar de ajuda, você pode me contatar por email: tiagorosadacost@gmail.com ou via LinkedIn https://www.linkedin.com/in/tiago-rosa-da-costa/
