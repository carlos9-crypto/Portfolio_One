package config

import (
	"os"
)

type Config struct {
	ServerPort   string
	AWSEndpoint  string
	AWSRegion    string
	SNSTopicArn  string
}

func Load() *Config {
	return &Config{
		ServerPort:  getEnv("SERVER_PORT", "8080"),
		AWSEndpoint: getEnv("AWS_ENDPOINT", "http://localhost:4566"),
		AWSRegion:   getEnv("AWS_REGION", "us-east-1"),
		SNSTopicArn: getEnv("SNS_TOPIC_ARN", "arn:aws:sns:us-east-1:000000000000:crypto-alerts"),
	}
}

func getEnv(key, defaultValue string) string {
	if value := os.Getenv(key); value != "" {
		return value
	}
	return defaultValue
}