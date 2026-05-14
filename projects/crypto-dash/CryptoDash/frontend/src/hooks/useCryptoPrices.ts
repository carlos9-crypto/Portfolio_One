import { useState, useEffect, useCallback } from 'react'

interface CryptoPrice {
  symbol: string
  name: string
  price: number
  change24h: number
  timestamp: string
}

export function useCryptoPrices() {
  const [prices, setPrices] = useState<CryptoPrice[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchPrices = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await fetch('http://localhost:8080/api/prices')
      if (!response.ok) throw new Error('Failed to fetch prices')
      const data = await response.json()
      setPrices(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchPrices()
    const interval = setInterval(fetchPrices, 30000) // Refresh every 30 seconds
    return () => clearInterval(interval)
  }, [fetchPrices])

  return { prices, loading, error, refreshPrices: fetchPrices }
}