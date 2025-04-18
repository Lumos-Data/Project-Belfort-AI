# Mock Stock Trading API

This is a mock API for a stock trading application. It provides endpoints for user authentication, stock transactions, portfolio management, and market data.

## Getting Started

1. Install required dependencies:
   ```
   pip install flask
   ```

2. Run the API:
   ```
   python app.py
   ```

The server will start on http://localhost:5000

## API Endpoints

### Authentication

#### Register a new user
- **URL**: `/auth/register`
- **Method**: `POST`
- **Request Body**:
  ```json
  {
    "email": "user@example.com",
    "password": "securepassword",
    "name": "John Doe"
  }
  ```
- **Success Response**: `201 Created`
  ```json
  {
    "message": "User registered successfully"
  }
  ```

#### Login
- **URL**: `/auth/login`
- **Method**: `POST`
- **Request Body**:
  ```json
  {
    "email": "user@example.com",
    "password": "securepassword"
  }
  ```
- **Success Response**: `200 OK`
  ```json
  {
    "access_token": "mock_token_user1",
    "refresh_token": "mock_refresh_user1"
  }
  ```

### Transactions

#### Buy stocks
- **URL**: `/transactions/buy`
- **Method**: `POST`
- **Request Body**:
  ```json
  {
    "product_id": "AAPL",
    "nrOfItems": 10
  }
  ```
- **Success Response**: `201 Created`
  ```json
  {
    "old_cash_amount": 10000.00,
    "new_cash_amount": 8247.70
  }
  ```

#### Sell stocks
- **URL**: `/transactions/sell`
- **Method**: `POST`
- **Request Body**:
  ```json
  {
    "product_id": "AAPL",
    "quantity": 5
  }
  ```
- **Success Response**: `201 Created`
  ```json
  {
    "old_cash_amount": 8247.70,
    "new_cash_amount": 9123.85
  }
  ```

#### Get all transactions
- **URL**: `/transactions`
- **Method**: `GET`
- **Success Response**: `200 OK`
  ```json
  [
    {
      "id": "123e4567-e89b-12d3-a456-426614174000",
      "user_id": "user1",
      "type": "BUY",
      "product_id": "AAPL",
      "quantity": 10,
      "price": 175.23,
      "amount": 1752.30,
      "timestamp": "2025-04-18T14:30:15.123456"
    },
    {
      "id": "223e4567-e89b-12d3-a456-426614174000",
      "user_id": "user1",
      "type": "SELL",
      "product_id": "AAPL",
      "quantity": 5,
      "price": 175.23,
      "amount": 876.15,
      "timestamp": "2025-04-18T15:45:30.123456"
    }
  ]
  ```

### Products

#### Get all products
- **URL**: `/products`
- **Method**: `GET`
- **Success Response**: `200 OK`
  ```json
  [
    {
      "id": "AAPL",
      "type": "STOCK",
      "name": "Apple Inc.",
      "issuer": "Apple",
      "industry": "Technology",
      "currentPrice": 175.23
    },
    {
      "id": "MSFT",
      "type": "STOCK",
      "name": "Microsoft Corporation",
      "issuer": "Microsoft",
      "industry": "Technology",
      "currentPrice": 339.72
    }
  ]
  ```

#### Get product details
- **URL**: `/products/:id?timeline=true/false`
- **Method**: `GET`
- **Parameters**:
  - `id`: Product ID (e.g., AAPL)
  - `timeline`: Set to "true" to include price history (optional)
- **Success Response**: `200 OK`
  ```json
  {
    "id": "AAPL",
    "type": "STOCK",
    "name": "Apple Inc.",
    "issuer": "Apple",
    "industry": "Technology",
    "currentPrice": 175.23,
    "timeline": [
      {
        "date": "2025-03-19",
        "price": 170.50
      },
      {
        "date": "2025-03-20",
        "price": 172.75
      }
    ]
  }
  ```

### Balance

#### Get user balance
- **URL**: `/balance`
- **Method**: `GET`
- **Success Response**: `200 OK`
  ```json
  {
    "cash_amount": 9123.85,
    "invested_amount": [
      {
        "product_id": "AAPL",
        "name": "Apple Inc.",
        "quantity": 5,
        "purchase_price": 175.23,
        "current_price": 175.23,
        "current_value": 876.15
      }
    ]
  }
  ```

#### Withdraw funds
- **URL**: `/balance/withdraw`
- **Method**: `POST`
- **Request Body**:
  ```json
  {
    "IBAN": "DE89370400440532013000",
    "BIC": "COBADEFFXXX",
    "amount": 1000
  }
  ```
- **Success Response**: `200 OK`
  ```json
  {
    "message": "Withdrawal of $1000 successfully initiated to DE89370400440532013000",
    "remaining_balance": 8123.85
  }
  ```

### Market News

#### Get market news
- **URL**: `/market/news`
- **Method**: `GET`
- **Success Response**: `200 OK`
  ```json
  [
    {
      "id": "news1",
      "title": "Tech Stocks Surge on AI Developments",
      "description": "Major tech companies see stock prices rise as new AI breakthroughs are announced.",
      "date": "2025-04-17",
      "source": "Financial Times"
    }
  ]
  ```

## Data Persistence

The mock API stores all data in JSON files in the `data` directory:
- `users.json`: User accounts
- `products.json`: Available stocks and ETFs
- `transactions.json`: Transaction history
- `balances.json`: User balances and investments

For development purposes, a default user is created with:
- Email: user@example.com
- Password: hashed_password123
- Initial balance: $10,000

## Notes

- This is a mock API for development and testing purposes only
- Authentication is simulated (no real JWT tokens)
- For simplicity, all API calls use a fixed user ID "user1"
- In a real implementation, user ID would be extracted from authentication tokens
