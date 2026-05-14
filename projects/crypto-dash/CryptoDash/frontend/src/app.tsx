import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertCircle, TrendingUp, TrendingDown, Bell, RefreshCw } from 'lucide-react'
import { useCryptoPrices } from './hooks/useCryptoPrices'

interface CryptoPrice {
  symbol: string
  name: string
  price: number
  change24h: number
  timestamp: string
}

interface Alert {
  id: string
  symbol: string
  targetPrice: number
  email: string
  alertType: 'above' | 'below'
  active: boolean
  createdAt: string
}

export default function App() {
  const { prices, loading, error, refreshPrices } = useCryptoPrices()
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [newAlert, setNewAlert] = useState({
    symbol: '',
    targetPrice: '',
    email: '',
    alertType: 'above' as 'above' | 'below'
  })

  const handleCreateAlert = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      const response = await fetch('http://localhost:8080/api/alerts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          symbol: newAlert.symbol.toUpperCase(),
          targetPrice: parseFloat(newAlert.targetPrice),
          email: newAlert.email,
          alertType: newAlert.alertType
        })
      })

      if (response.ok) {
        const alert = await response.json()
        setAlerts([...alerts, alert])
        setNewAlert({ symbol: '', targetPrice: '', email: '', alertType: 'above' })
      }
    } catch (error) {
      console.error('Error creating alert:', error)
    }
  }

  const handleDeleteAlert = async (id: string) => {
    try {
      await fetch(`http://localhost:8080/api/alerts/${id}`, { method: 'DELETE' })
      setAlerts(alerts.filter(a => a.id !== id))
    } catch (error) {
      console.error('Error deleting alert:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white flex items-center gap-3">
              <Bell className="w-10 h-10 text-purple-400" />
              CryptoDash
            </h1>
            <p className="text-slate-300 mt-2">Dashboard de Criptomonedas con Alertas en Tiempo Real</p>
          </div>
          <Button onClick={refreshPrices} variant="outline" size="icon" className="text-white border-purple-400 hover:bg-purple-500">
            <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
          </Button>
        </div>

        {/* Crypto Prices Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading && <p className="text-white">Cargando precios...</p>}
          {error && <p className="text-red-400">Error: {error}</p>}
          {!loading && !error && prices.map((crypto: CryptoPrice) => (
            <Card key={crypto.symbol} className="bg-slate-800/50 border-slate-700 text-white backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{crypto.symbol}</span>
                  {crypto.change24h >= 0 ? (
                    <TrendingUp className="w-5 h-5 text-green-400" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-red-400" />
                  )}
                </CardTitle>
                <CardDescription className="text-slate-300">{crypto.name}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">${crypto.price.toLocaleString()}</div>
                <p className={`text-sm mt-2 ${crypto.change24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {crypto.change24h >= 0 ? '+' : ''}{crypto.change24h}% (24h)
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Create Alert Form */}
        <Card className="bg-slate-800/50 border-slate-700 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-6 h-6 text-purple-400" />
              Crear Alerta de Precio
            </CardTitle>
            <CardDescription className="text-slate-300">
              Recibe notificaciones por email cuando el precio alcance tu objetivo
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreateAlert} className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label htmlFor="symbol">Criptomoneda</Label>
                <Input
                  id="symbol"
                  placeholder="BTC, ETH, SOL..."
                  value={newAlert.symbol}
                  onChange={(e) => setNewAlert({...newAlert, symbol: e.target.value})}
                  className="bg-slate-700 border-slate-600 text-white uppercase"
                  required
                  maxLength={10}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="targetPrice">Precio Objetivo</Label>
                <Input
                  id="targetPrice"
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                  value={newAlert.targetPrice}
                  onChange={(e) => setNewAlert({...newAlert, targetPrice: e.target.value})}
                  className="bg-slate-700 border-slate-600 text-white"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="alertType">Tipo de Alerta</Label>
                <Select 
                  value={newAlert.alertType} 
                  onValueChange={(value: 'above' | 'below') => setNewAlert({...newAlert, alertType: value})}
                >
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 border-slate-600">
                    <SelectItem value="above" className="text-white">Por encima de</SelectItem>
                    <SelectItem value="below" className="text-white">Por debajo de</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="tu@email.com"
                  value={newAlert.email}
                  onChange={(e) => setNewAlert({...newAlert, email: e.target.value})}
                  className="bg-slate-700 border-slate-600 text-white"
                  required
                />
              </div>

              <Button type="submit" className="md:col-span-4 bg-purple-600 hover:bg-purple-700">
                Crear Alerta
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Active Alerts */}
        <Card className="bg-slate-800/50 border-slate-700 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="w-6 h-6 text-yellow-400" />
              Alertas Activas
            </CardTitle>
          </CardHeader>
          <CardContent>
            {alerts.length === 0 ? (
              <p className="text-slate-400">No tienes alertas activas</p>
            ) : (
              <div className="space-y-3">
                {alerts.map((alert) => (
                  <div key={alert.id} className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="text-2xl font-bold">{alert.symbol}</div>
                      <div>
                        <p className="text-sm text-slate-300">
                          Alertar cuando esté <span className={alert.alertType === 'above' ? 'text-green-400' : 'text-red-400'}>
                            {alert.alertType === 'above' ? 'por encima' : 'por debajo'}
                          </span> de ${alert.targetPrice.toLocaleString()}
                        </p>
                        <p className="text-xs text-slate-400">{alert.email}</p>
                      </div>
                    </div>
                    <Button 
                      variant="destructive" 
                      size="sm"
                      onClick={() => handleDeleteAlert(alert.id)}
                    >
                      Eliminar
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}