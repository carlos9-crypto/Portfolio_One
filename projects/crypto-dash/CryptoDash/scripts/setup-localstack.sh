#!/bin/bash

echo "🚀 Setting up LocalStack SNS..."

# Wait for LocalStack to be ready
echo "⏳ Waiting for LocalStack..."
while ! curl -s http://localhost:4566/_localstack/health > /dev/null; do
    sleep 2
done

echo "✅ LocalStack is ready!"

# Create SNS Topic
echo "📢 Creating SNS Topic..."
TOPIC_ARN=$(awslocal sns create-topic --name crypto-alerts --query 'TopicArn' --output text)
echo "✅ Topic created: $TOPIC_ARN"

# Create SQS Queue for dead letter messages
echo "📬 Creating SQS Queue..."
awslocal sqs create-queue --queue-name crypto-alerts-dlq
echo "✅ Queue created"

echo "🎉 Setup complete!"
echo "SNS Topic ARN: $TOPIC_ARN"