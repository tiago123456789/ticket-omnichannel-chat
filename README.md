
## Ticket omnichannel chat

[🇧🇷 Versão em Português](README_PT_BR.md)

[🎥 Playlist of videos explaining the app](https://youtu.be/PVYrSyf1CSo?si=wc4N3oqD_xEMaRPI)

The app is a ticket omnichannel chat app where allow you monitory all the tickets of your company in one place.

## Features

- AI chatbot to answer the tickets
 - Allow redirect to human agent. PS: using tool from chatgpt
 - Allow finish the ticket only to say "close ticket". PS: using tool from chatgpt
- Allow the agent stop the AI chatbot and start the support the user
- List of tickets  queued, initialized and done
- Allow the agent send message to the user
- Integration with 4 platforms:
    - Whatsapp
    - Telegram
    - Facebook
    - Discord


## Tech stack

- Node.js(>=v20.0.0)
- Typescript
- Next.js
- Vercel functions(Next.js backend)
- Supabase(Database and realtime features)
- ChatGPT(Open AI)
- Tailwind CSS
- Shadcn UI
- N8n(Automation)
    - Integration Instagram
    - Integration Whatsapp
    - Integration Telegram
    - Integration Discord
- Extra tools
    - Ngrok


## How to run locally

- Clone the repository
- Install dependencies using the command `pnpm install`
- Create a .env file based on the env.example
- Run command `pnpm run migrate` to run migrations on the database and create the tables: *tickets* and *messages*
- Run command `pnpm run rollback` to rollback migrations on the database and delete the tables: *tickets* and *messages*

- Run the app using the command `pnpm run dev`


## Environment variables
```txt

DB_HOST= // Host from Supabase database
DB_USER= // User from Supabase database
DB_PASSWORD= // Password from Supabase database
DB_NAME= // Name from Supabase database
DB_PORT= // Port from Supabase database

SUPABASE_SERVICE_ROLE_KEY= // Service role key from Supabase
NEXT_PUBLIC_SUPABASE_URL= // URL from Supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY= // Anon key from Supabase
USER_EMAIL= // Email/Username to login in Supabase. For example: admin
USER_PASSWORD= // Password to login in Supabase. For example: admin
JWT_SECRET= // Secret to generate JWT. PS: random string value

WEBHOOK_SEND_MESSAGE= // Webhook to send message to the user. PS: webhook from N8N, 
more specific: get the webhook link from N8N automation named "TicketOmnichannelChat___Process_message_agent_sent"
API_KEY_NEW_EVENT= // API key to create a new event. PS: set the same value of the environment variable API_KEY_NEW_EVENT from N8N automation named "TicketOmnichannelChat___Process_message_agent_sent"
API_KEY_MARK_INACTIVE_DONE= // API key to mark a ticket as inactive or done. PS: 
When you create a scheduler to call the link to mark the ticket as done, you need to set a header key named 'x-api-key' with the value of the environment variable API_KEY_MARK_INACTIVE_DONE
```

## How to run in production

- Setup repository to deploy on Vercel
- Setup Supabase to deploy the database
- Set environment variables on Vercel project
- Run command `pnpm run migrate` to run migrations on the database and create the tables: *tickets* and *messages*
- Create policy to allow anon user select table tickets and messages.
- Create policy to allow service role user execute all actions on tables *tickets* and *messages*
- Setup N8N all the automations on N8N self-hosted instance. PS: you need a self-hosted instance of N8N, because I used community nodes and the N8N cloud doesn't support it.

### N8N
- TicketOmnichannelChat - Knowledge base. PS: generate the knowledge base and save it on Supabase database.
- TicketOmnichannelChat - Finish the ticket. PS: finish the ticket when the agent say "close ticket".
- TicketOmnichannelChat - Transfer to the human agent. PS: transfer the ticket to the human agent.
- Integration Instagram
- Integration Whatsapp. 
- Integration Telegram
- Integration Discord. PS: you need to install https://www.npmjs.com/package/n8n-nodes-discord-dnd to use the integration Discord

## App architecture
![App architecture](architecture.svg)

## Do you need help?

- If you need help, you can contact me on email: tiagorosadacost@gmail.com or via Linkedin https://www.linkedin.com/in/tiago-rosa-da-costa/