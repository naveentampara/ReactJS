# Tally (React 18, MUI 5, Vite)
Requires Node 20+.

    npm install
    cp .env.example .env      # Windows: copy .env.example .env
    npm run dev               # http://localhost:5173
    npm run build && npm run preview

Demo mode is on unless `VITE_USE_MOCK=false`. Any valid credentials work; an email containing `fail` shows the error state. Demo data resets on reload.

## Connect your API
Set `VITE_API_BASE_URL` and `VITE_USE_MOCK=false`, restart, then match these placeholders in `src/api/`:

| Call | Placeholder | Body | Expected response |
|---|---|---|---|
| login | POST /auth/login | email, password | { token, user: { name, email } } |
| register | POST /auth/register | name, email, password | { token, user } |
| password | PUT /auth/password | currentPassword, newPassword | 204 |
| list | GET /todos | | Todo[] |
| create | POST /todos | title, description, priority, dueDate, completed | Todo |
| update | PUT /todos/:id | full Todo fields | Todo |
| delete | DELETE /todos/:id | | 204 |

Todo: `{ id, title, description, priority: low|medium|high, dueDate: "YYYY-MM-DD" or "", completed }`.
Auth is sent as `Authorization: Bearer <token>` (change in `src/api/client.js`). Errors show the response's `message` if present. Expired-session handling depends on your backend and is not included.
