package models

import "time"

type Alert struct {
	ID           string    `json:"id"`
	Symbol       string    `json:"symbol"`
	TargetPrice  float64   `json:"targetPrice"`
	CurrentPrice float64   `json:"currentPrice"`
	Email        string    `json:"email"`
	AlertType    string    `json:"alertType"` // "above" or "below"
	Active       bool      `json:"active"`
	CreatedAt    time.Time `json:"createdAt"`
	UpdatedAt    time.Time `json:"updatedAt"`
}

type CreateAlertRequest struct {
	Symbol      string  `json:"symbol" validate:"required,min=1,max=10"`
	TargetPrice float64 `json:"targetPrice" validate:"required,gt=0"`
	Email       string  `json:"email" validate:"required,email"`
	AlertType   string  `json:"alertType" validate:"required,oneof=above below"`
}

type AlertMessage struct {
	Symbol       string  `json:"symbol"`
	CurrentPrice float64 `json:"currentPrice"`
	TargetPrice  float64 `json:"targetPrice"`
	Email        string  `json:"email"`
	AlertType    string  `json:"alertType"`
	Message      string  `json:"message"`
	Timestamp    time.Time `json:"timestamp"`
}