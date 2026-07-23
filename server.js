// Standalone product catalog API.
// Serves the json-server /products routes from db.json and an interactive
// Swagger UI (from openapi.yaml) at /docs. Run with `npm run server`.
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

// json-server and swagger-ui-express are CommonJS packages.
const require = createRequire(import.meta.url)
const jsonServer = require('json-server')
const swaggerUi = require('swagger-ui-express')

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PORT = 3001

const server = jsonServer.create()
const router = jsonServer.router(path.join(__dirname, 'db.json'))

server.use(jsonServer.defaults())

// Raw OpenAPI spec; Swagger UI below loads it from this URL.
server.get('/openapi.yaml', (_req, res) => {
  res.type('text/yaml').sendFile(path.join(__dirname, 'openapi.yaml'))
})

// Interactive API docs.
const swaggerOptions = { swaggerOptions: { url: '/openapi.yaml' } }
server.use(
  '/docs',
  swaggerUi.serveFiles(undefined, swaggerOptions),
  swaggerUi.setup(undefined, swaggerOptions),
)

server.use(router)

server.listen(PORT, () => {
  console.log(`API:  http://localhost:${PORT}/products`)
  console.log(`Docs: http://localhost:${PORT}/docs`)
})
