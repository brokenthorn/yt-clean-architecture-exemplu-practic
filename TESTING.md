● Start the server:
  bun run src/index.ts

  Test happy path (201):
  curl -X POST http://localhost:3000/api/users \
    -H "Content-Type: application/json" \
    -d '{"email":"alice@example.com","username":"alice"}'

  Test validation error (422):
  curl -X POST http://localhost:3000/api/users \
    -H "Content-Type: application/json" \
    -d '{"email":"x","username":"ab"}'
