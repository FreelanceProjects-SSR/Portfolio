# Contact Mail Backend

This backend sends contact form enquiries to `santhoseraj37@gmail.com`.

## Setup

1. Copy `.env.example` to `.env`.
2. Fill SMTP details. For Gmail, use an app password, not your normal Gmail password.
3. Start the backend from the project root:

```bash
npm run server
```

The React form sends requests to:

```text
http://localhost:4000/api/contact
```
