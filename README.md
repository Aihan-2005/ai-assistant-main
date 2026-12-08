# Persian AI assistant interface

A Persian-language Next.js frontend with account screens and a chat workspace. The home, login and registration screens currently submit the login flow to an external API. A separate registration helper is defined in the service layer. The chat screen includes a message input and media-generation cards, but message submission and model inference are not wired up.

## Run the frontend

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. Visit `/chat` to preview the workspace. For account flows, set `NEXT_PUBLIC_API_URL` in `.env.local` before starting Next.js. Its default is `http://localhost:5000/api/v1`.

## Account API contract

| Operation | Request relative to the API base |
| --- | --- |
| Register | `POST /auth/register` |
| Sign in | `POST /auth/login` |
| Read the current user | `GET /auth/me` |
| Sign out | `POST /auth/logout` |

The fetch wrapper includes cookies. The auth service keeps the access token in memory and adds it to the current-user request. A backend on a different origin must accept credentialed browser requests from the frontend origin.

See the [request wrapper](src/services/apiClient.ts), [authentication service](src/services/authService.ts) and [chat component](src/components/chat/ChatContainer.tsx).
