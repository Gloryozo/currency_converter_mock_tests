import { useState, type FormEvent } from 'react'
import './App.css'

function App() {
  const [amount, setAmount] = useState('100')
  const [from, setFrom] = useState('USD')
  const [to, setTo] = useState('EUR')
  const [convertedAmount, setConvertedAmount] = useState<number | null>(null)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setConvertedAmount(null)

    try {
      setIsLoading(true)

      const response = await fetch('http://localhost:3000/api/convert/amount', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: Number(amount),
          from,
          to,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        const message = typeof data?.error === 'string' ? data.error : 'Conversion failed.'
        throw new Error(message)
      }

      setConvertedAmount(data.amount)
    } catch (submitError) {
      if (submitError instanceof Error) {
        setError(submitError.message)
      } else {
        setError('Something went wrong while converting.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="page">
      <section className="card">
        <h1>Currency Converter</h1>
        <p className="subtitle">Convert values between currencies using your backend API.</p>

        <form onSubmit={handleSubmit} className="form">
          <label htmlFor="amount">Amount</label>
          <input
            id="amount"
            type="number"
            min="0"
            step="any"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            required
          />

          <label htmlFor="from">From</label>
          <input
            id="from"
            type="text"
            maxLength={3}
            value={from}
            onChange={(event) => setFrom(event.target.value.toUpperCase())}
            required
          />

          <label htmlFor="to">To</label>
          <input
            id="to"
            type="text"
            maxLength={3}
            value={to}
            onChange={(event) => setTo(event.target.value.toUpperCase())}
            required
          />

          <button type="submit" disabled={isLoading}>
            {isLoading ? 'Converting...' : 'Convert'}
          </button>
        </form>

        {convertedAmount !== null && <p className="result">Converted Amount: {convertedAmount}</p>}
        {error && <p className="error">{error}</p>}
      </section>
    </main>
  )
}

export default App
