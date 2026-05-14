package handlers

import (
	"context"
	"encoding/json"
	"log"
	"net/http"
	"time"

	"cryptodash/internal/services"

	"github.com/google/uuid"
	"github.com/gorilla/mux"
)

type AlertHandler struct {
	snsService   *services.SNSService
	priceService *services.PriceService
	alerts       map[string]Alert
}

type Alert struct {
	ID           string    `json:"id"`
	Symbol       string    `json:"symbol"`
	TargetPrice  float64   `json:"targetPrice"`
	CurrentPrice float64   `json:"currentPrice"`
	Email        string    `json:"email"`
	AlertType    string    `json:"alertType"`
	Active       bool      `json:"active"`
	CreatedAt    time.Time `json:"createdAt"`
}

type CreateAlertRequest struct {
	Symbol      string  `json:"symbol" validate:"required,min=1,max=10"`
	TargetPrice float64 `json:"targetPrice" validate:"required,gt=0"`
	Email       string  `json:"email" validate:"required,email"`
	AlertType   string  `json:"alertType" validate:"required,oneof=above below"`
}

func NewAlertHandler(sns *services.SNSService, priceSvc *services.PriceService) *AlertHandler {
	return &AlertHandler{
		snsService:   sns,
		priceService: priceSvc,
		alerts:       make(map[string]Alert),
	}
}

func (h *AlertHandler) CreateAlert(w http.ResponseWriter, r *http.Request) {
	var req CreateAlertRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, "Invalid request body", http.StatusBadRequest)
		return
	}

	// Validation
	if req.Symbol == "" || req.TargetPrice <= 0 || req.Email == "" {
		http.Error(w, "Missing required fields", http.StatusBadRequest)
		return
	}

	alert := Alert{
		ID:           uuid.New().String(),
		Symbol:       req.Symbol,
		TargetPrice:  req.TargetPrice,
		CurrentPrice: 0.0,
		Email:        req.Email,
		AlertType:    req.AlertType,
		Active:       true,
		CreatedAt:    time.Now(),
	}

	h.alerts[alert.ID] = alert

	// Subscribe email to SNS topic
	ctx := context.Background()
	if err := h.snsService.SubscribeEmail(ctx, req.Email); err != nil {
		log.Printf("Warning: Failed to subscribe email: %v", err)
	}

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusCreated)
	json.NewEncoder(w).Encode(alert)
}

func (h *AlertHandler) ListAlerts(w http.ResponseWriter, r *http.Request) {
	alerts := make([]Alert, 0, len(h.alerts))
	for _, alert := range h.alerts {
		alerts = append(alerts, alert)
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(alerts)
}

func (h *AlertHandler) DeleteAlert(w http.ResponseWriter, r *http.Request) {
	vars := mux.Vars(r)
	id := vars["id"]

	if _, exists := h.alerts[id]; !exists {
		http.Error(w, "Alert not found", http.StatusNotFound)
		return
	}

	delete(h.alerts, id)

	w.WriteHeader(http.StatusNoContent)
}
