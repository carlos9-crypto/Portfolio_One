package services

import (
	"context"
	"encoding/json"
	"fmt"
	"log"

	"github.com/aws/aws-sdk-go-v2/aws"
	"github.com/aws/aws-sdk-go-v2/config"
	"github.com/aws/aws-sdk-go-v2/service/sns"
)

type SNSService struct {
	client   *sns.Client
	topicArn string
}

type AlertMessage struct {
	Symbol       string  `json:"symbol"`
	CurrentPrice float64 `json:"currentPrice"`
	TargetPrice  float64 `json:"targetPrice"`
	Email        string  `json:"email"`
	AlertType    string  `json:"alertType"`
}

func NewSNSService(endpoint, region, topicArn string) *SNSService {
	customResolver := aws.EndpointResolverWithOptionsFunc(
		func(service, region string, options ...interface{}) (aws.Endpoint, error) {
			return aws.Endpoint{
				PartitionID:   "aws",
				URL:           endpoint,
				SigningRegion: region,
			}, nil
		},
	)

	cfg, err := config.LoadDefaultConfig(context.Background(),
		config.WithRegion(region),
		config.WithEndpointResolverWithOptions(customResolver),
	)
	if err != nil {
		log.Fatalf("Unable to load SDK config: %v", err)
	}

	return &SNSService{
		client:   sns.NewFromConfig(cfg),
		topicArn: topicArn,
	}
}

func (s *SNSService) SendAlert(ctx context.Context, msg AlertMessage) error {
	messageBytes, err := json.Marshal(msg)
	if err != nil {
		return fmt.Errorf("failed to marshal message: %w", err)
	}

	input := &sns.PublishInput{
		Message:  aws.String(string(messageBytes)),
		TopicArn: aws.String(s.topicArn),
		Subject:  aws.String(fmt.Sprintf("Crypto Alert: %s", msg.Symbol)),
	}

	result, err := s.client.Publish(ctx, input)
	if err != nil {
		return fmt.Errorf("failed to publish message: %w", err)
	}

	log.Printf("Alert sent! Message ID: %s", *result.MessageId)
	return nil
}

func (s *SNSService) SubscribeEmail(ctx context.Context, email string) error {
	input := &sns.SubscribeInput{
		Protocol: aws.String("email"),
		Endpoint: aws.String(email),
		TopicArn: aws.String(s.topicArn),
	}

	result, err := s.client.Subscribe(ctx, input)
	if err != nil {
		return fmt.Errorf("failed to subscribe email: %w", err)
	}

	log.Printf("Subscription created: %s", *result.SubscriptionArn)
	return nil
}
