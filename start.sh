#!/bin/bash

# Configuration
PORT=9898
APP_FILE="app.js"

echo "🚀 Starting TradeX Asia Server..."

# Find and kill any process running on the specified port
PID=$(lsof -t -i:$PORT)

if [ -z "$PID" ]; then
    echo "✅ No existing process found on port $PORT."
else
    echo "⚠️  Found process $PID on port $PORT. Killing it..."
    kill -9 $PID
    sleep 1 # Wait for the port to be fully released
    echo "✅ Port $PORT cleared."
fi

# Run the node application
echo "📦 Running node $APP_FILE..."
node $APP_FILE
