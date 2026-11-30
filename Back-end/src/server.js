import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import dotenv from 'dotenv'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'
import apiRoutes from './routes/index.js'

dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const distPath = path.resolve(__dirname, '../../Front-end/dist')

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}))
app.use(morgan('dev'))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Mount API routes
app.use('/api', apiRoutes)

// Serve Front-end production build if available
if (fs.existsSync(distPath)) {
  console.log(`📦 Serving production Front-end build from: ${distPath}`)
  app.use(express.static(distPath))
  // All other non-API routes serve index.html for Vue Router History mode (Express 5 safe)
  app.use((req, res, next) => {
    if (req.path.startsWith('/api')) return next()
    res.sendFile(path.join(distPath, 'index.html'))
  })
} else {
  // Root Welcome Route when dist is not yet built
  app.get('/', (req, res) => {
    res.json({
      brand: 'Prayosha Privilege',
      description: 'Surat Restaurant & Banquet ERP Backend System',
      apiDocs: '/api/health',
      version: '2.0.0',
      note: 'Run npm run build in Front-end to serve the full ERP web app directly from this URL.'
    })
  })
}

// Error Handler
app.use((err, req, res, next) => {
  console.error('API Error:', err.stack)
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  })
})

// Start HTTP server
app.listen(PORT, () => {
  console.log(`
  ======================================================
  🍽️ Prayosha Privilege ERP - Back-end Service Started
  📍 Location: Surat, Gujarat
  🚀 Port: http://localhost:${PORT}
  📡 API Health: http://localhost:${PORT}/api/health
  ======================================================
  `)
})
