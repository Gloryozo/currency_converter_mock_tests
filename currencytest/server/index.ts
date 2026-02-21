import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import currencyRoutes from './routes/currencyController'

dotenv.config()
export const app = express()

app.use(cors())
app.use(express.json())
app.use('/api', currencyRoutes)

const PORT = process.env.PORT || 3000

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
  })
}
