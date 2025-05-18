"""
Script to generate mock portfolio data for the historic portfolio endpoint.
This creates a test user with transactions over the past 7 days.
"""
import sys
import os
from datetime import datetime, timedelta
import random
import json

# Sample stock data
STOCKS = [
    {"symbol": "AAPL", "name": "Apple Inc.", "current_price": 183.50},
    {"symbol": "MSFT", "name": "Microsoft Corporation", "current_price": 405.32},
    {"symbol": "GOOGL", "name": "Alphabet Inc.", "current_price": 173.98}
]

# Sample user
TEST_USER = {
    "id": 1,
    "email": "portfolio_test@example.com",
    "password": "password123",
    "balance": 10000.00
}

def generate_mock_data():
    """Generate mock portfolio data for the past 7 days"""
    
    # Set up data structures
    user = TEST_USER.copy()
    products = {}
    product_ids = {}
    transactions = []
    user_products = []
    
    # Create product records
    for i, stock in enumerate(STOCKS, 1):
        product_id = i
        product_ids[stock['symbol']] = product_id
        products[product_id] = {
            "id": product_id,
            "symbol": stock['symbol'],
            "company_name": stock['name'],
            "current_price": stock['current_price']
        }
    
    # Track our balance and holdings
    balance = user['balance']
    holdings = {}  # product_id -> quantity
    
    # Generate transactions for the past 7 days
    end_date = datetime.now()
    start_date = end_date - timedelta(days=7)
    
    current_date = start_date
    day = 0
    transaction_id = 1
    user_product_id = 1
    
    while current_date <= end_date:
        day += 1
        
        # Day 1: Buy some stocks
        if day == 1:
            for symbol, product_id in product_ids.items():
                stock = next(s for s in STOCKS if s['symbol'] == symbol)
                price = round(stock['current_price'] * random.uniform(0.95, 1.05), 2)  # Slight price variation
                quantity = random.randint(5, 15)
                
                # Record transaction
                tx_date = current_date.replace(hour=10, minute=random.randint(0, 59))
                total_cost = price * quantity
                
                transaction = {
                    "id": transaction_id,
                    "user_id": user['id'],
                    "product_id": product_id,
                    "transaction_type": "buy",
                    "quantity": quantity,
                    "price_per_unit": price,
                    "total_amount": total_cost,
                    "timestamp": tx_date.isoformat()
                }
                transactions.append(transaction)
                transaction_id += 1
                
                # Update balance
                balance -= total_cost
                
                # Update holdings
                holdings[product_id] = holdings.get(product_id, 0) + quantity
                
                # Create user_products entries (one per share)
                for _ in range(quantity):
                    user_product = {
                        "id": user_product_id,
                        "user_id": user['id'],
                        "product_id": product_id,
                        "purchase_price": price,
                        "purchase_date": tx_date.isoformat()
                    }
                    user_products.append(user_product)
                    user_product_id += 1
        
        # Day 3: Sell some Apple stock
        elif day == 3:
            apple_id = product_ids['AAPL']
            if apple_id in holdings and holdings[apple_id] > 0:
                apple = next(s for s in STOCKS if s['symbol'] == 'AAPL')
                price = round(apple['current_price'] * random.uniform(0.97, 1.03), 2)
                quantity = min(3, holdings[apple_id])
                
                # Record transaction
                tx_date = current_date.replace(hour=14, minute=random.randint(0, 59))
                total_earned = price * quantity
                
                transaction = {
                    "id": transaction_id,
                    "user_id": user['id'],
                    "product_id": apple_id,
                    "transaction_type": "sell",
                    "quantity": quantity,
                    "price_per_unit": price,
                    "total_amount": total_earned,
                    "timestamp": tx_date.isoformat()
                }
                transactions.append(transaction)
                transaction_id += 1
                
                # Update balance
                balance += total_earned
                
                # Update holdings
                holdings[apple_id] -= quantity
                
                # Remove oldest user_products for this stock (FIFO)
                apple_products = [p for p in user_products if p['product_id'] == apple_id and p['user_id'] == user['id']]
                apple_products.sort(key=lambda x: x['purchase_date'])
                
                for i in range(min(quantity, len(apple_products))):
                    user_products.remove(apple_products[i])
        
        # Day 5: Buy more Microsoft
        elif day == 5:
            msft_id = product_ids['MSFT']
            msft = next(s for s in STOCKS if s['symbol'] == 'MSFT')
            price = round(msft['current_price'] * random.uniform(0.98, 1.02), 2)
            quantity = random.randint(3, 8)
            
            # Record transaction
            tx_date = current_date.replace(hour=11, minute=random.randint(0, 59))
            total_cost = price * quantity
            
            transaction = {
                "id": transaction_id,
                "user_id": user['id'],
                "product_id": msft_id,
                "transaction_type": "buy",
                "quantity": quantity,
                "price_per_unit": price,
                "total_amount": total_cost,
                "timestamp": tx_date.isoformat()
            }
            transactions.append(transaction)
            transaction_id += 1
            
            # Update balance
            balance -= total_cost
            
            # Update holdings
            holdings[msft_id] = holdings.get(msft_id, 0) + quantity
            
            # Create user_products entries
            for _ in range(quantity):
                user_product = {
                    "id": user_product_id,
                    "user_id": user['id'],
                    "product_id": msft_id,
                    "purchase_price": price,
                    "purchase_date": tx_date.isoformat()
                }
                user_products.append(user_product)
                user_product_id += 1
        
        # Update the user's balance
        user['balance'] = balance
        
        # Move to next day
        current_date += timedelta(days=1)
    
    # Create output
    output = {
        "user": user,
        "products": list(products.values()),
        "transactions": transactions,
        "user_products": user_products
    }
    
    # Save to a JSON file
    with open('mock_portfolio_data.json', 'w') as f:
        json.dump(output, f, indent=2)
    
    print("Mock data generated and saved to mock_portfolio_data.json")
    print(f"User ID: {user['id']}")
    print(f"Email: {user['email']}")
    print(f"Final balance: ${balance:.2f}")
    print("Holdings:")
    for symbol, product_id in product_ids.items():
        quantity = holdings.get(product_id, 0)
        print(f"  {symbol}: {quantity} shares")

if __name__ == "__main__":
    generate_mock_data()