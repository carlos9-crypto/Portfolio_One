package handlers

import (
	"encoding/json"
	"net/http"
	"time"

	"cryptodash/internal/services"

	"github.com/gorilla/mux"
)

type CryptoHandler struct {
	snsService   *services.SNSService
	priceService *services.PriceService
}

type CryptoPrice struct {
	Symbol    string    `json:"symbol"`
	Name      string    `json:"name"`
	Price     float64   `json:"price"`
	Change24h float64   `json:"change24h"`
	Timestamp time.Time `json:"timestamp"`
}

func NewCryptoHandler(sns *services.SNSService, priceSvc *services.PriceService) *CryptoHandler {
	return &CryptoHandler{
		snsService:   sns,
		priceService: priceSvc,
	}
}

func (h *CryptoHandler) GetPrices(w http.ResponseWriter, r *http.Request) {
	ctx := r.Context()
	prices, err := h.priceService.GetPrices(ctx)
	if err != nil {
		http.Error(w, "Failed to fetch prices", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(prices)
}

func (h *CryptoHandler) GetPriceBySymbol(w http.ResponseWriter, r *http.Request) {
	vars := mux.Vars(r)
	symbol := vars["symbol"]

	ctx := r.Context()
	price, err := h.priceService.GetPriceBySymbol(ctx, symbol)
	if err != nil {
		http.Error(w, err.Error(), http.StatusNotFound)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(price)
}
