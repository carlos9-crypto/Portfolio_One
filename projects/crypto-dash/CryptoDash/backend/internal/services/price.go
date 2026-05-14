package services

import (
	"context"
	"fmt"
	"net/http"
	"time"
)

type PriceService struct {
	client *http.Client
}

type CryptoPrice struct {
	Symbol    string    `json:"symbol"`
	Name      string    `json:"name"`
	Price     float64   `json:"price"`
	Change24h float64   `json:"change24h"`
	Timestamp time.Time `json:"timestamp"`
}

func NewPriceService() *PriceService {
	return &PriceService{
		client: &http.Client{
			Timeout: 10 * time.Second,
		},
	}
}

func (s *PriceService) GetPrices(ctx context.Context) ([]CryptoPrice, error) {
	prices := []CryptoPrice{
		{
			Symbol:    "BTC",
			Name:      "Bitcoin",
			Price:     43250.50,
			Change24h: 2.5,
			Timestamp: time.Now(),
		},
		{
			Symbol:    "ETH",
			Name:      "Ethereum",
			Price:     2580.75,
			Change24h: -1.2,
			Timestamp: time.Now(),
		},
		{
			Symbol:    "SOL",
			Name:      "Solana",
			Price:     98.45,
			Change24h: 5.8,
			Timestamp: time.Now(),
		},
		{
			Symbol:    "ADA",
			Name:      "Cardano",
			Price:     0.52,
			Change24h: 0.9,
			Timestamp: time.Now(),
		},
	}

	return prices, nil
}

func (s *PriceService) GetPriceBySymbol(ctx context.Context, symbol string) (*CryptoPrice, error) {
	prices, err := s.GetPrices(ctx)
	if err != nil {
		return nil, err
	}

	for _, price := range prices {
		if price.Symbol == symbol {
			return &price, nil
		}
	}

	return nil, fmt.Errorf("cryptocurrency %s not found", symbol)
}

// CheckAlerts checks if any alerts should be triggered
func (s *PriceService) CheckAlerts(ctx context.Context, symbol string, targetPrice float64, alertType string) (bool, float64, error) {
	price, err := s.GetPriceBySymbol(ctx, symbol)
	if err != nil {
		return false, 0, err
	}

	triggered := false
	switch alertType {
	case "above":
		triggered = price.Price >= targetPrice
	case "below":
		triggered = price.Price <= targetPrice
	}

	return triggered, price.Price, nil
}
