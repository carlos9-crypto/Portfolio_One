package main

import (
	"log"
	"net/http"
	"os"

	"cryptodash/internal/handlers"
	"cryptodash/internal/services"

	"github.com/gorilla/mux"
	"github.com/rs/cors"
)

func main() {
	// Initialize services
	snsService := services.NewSNSService(
		getEnv("AWS_ENDPOINT", "http://localhost:4566"),
		getEnv("AWS_REGION", "us-east-1"),
		getEnv("SNS_TOPIC_ARN", "arn:aws:sns:us-east-1:000000000000:crypto-alerts"),
	)

	priceService := services.NewPriceService()

	// Initialize handlers
	cryptoHandler := handlers.NewCryptoHandler(snsService, priceService)
	alertHandler := handlers.NewAlertHandler(snsService, priceService)

	// Setup router
	r := mux.NewRouter()

	// API Routes
	api := r.PathPrefix("/api").Subrouter()
	api.HandleFunc("/prices", cryptoHandler.GetPrices).Methods("GET")
	api.HandleFunc("/prices/{symbol}", cryptoHandler.GetPriceBySymbol).Methods("GET")
	api.HandleFunc("/alerts", alertHandler.CreateAlert).Methods("POST")
	api.HandleFunc("/alerts", alertHandler.ListAlerts).Methods("GET")
	api.HandleFunc("/alerts/{id}", alertHandler.DeleteAlert).Methods("DELETE")

	// Health check
	r.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusOK)
		w.Write([]byte("OK"))
	}).Methods("GET")

	// CORS
	handler := cors.Default().Handler(r)

	log.Println("🚀 Server running on port 8080")
	log.Fatal(http.ListenAndServe(":8080", handler))
}

func getEnv(key, defaultValue string) string {
	if value := os.Getenv(key); value != "" {
		return value
	}
	return defaultValue
}
