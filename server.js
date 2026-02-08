import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'

const app = express()
const PORT = process.env.PORT || 3000

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const staticPath = path.join(__dirname, 'dist')

// Respond with no content for favicon requests to avoid serving a favicon
app.get('/favicon.ico', (req, res) => res.status(204).end())

app.use(express.static(staticPath))

app.get('*', (req, res) => {
  res.sendFile(path.join(staticPath, 'index.html'))
})

app.listen(PORT, () => {
  console.log(`Server listening on ${PORT}`)
})
