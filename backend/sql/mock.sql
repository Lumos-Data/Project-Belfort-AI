-- 1. Bestehende Daten löschen
DELETE FROM user_product;
DELETE FROM "transaction";
DELETE FROM product_price where prouct_id = 0 or product_id = 1 or product_id = 2 or product_id = 3;
DELETE FROM product where id = 0 or id = 1 or id = 2 or id = 3;

-- 2. Produkte
INSERT INTO product (id, symbol, company_name, current_price, last_updated) VALUES
(1, 'AAPL', 'Apple Inc.', 175.25, '2025-05-17'),
(2, 'GOOGL', 'Alphabet Inc.', 135.5, '2025-05-17'),
(3, 'TSLA', 'Tesla Inc.', 150.0, '2025-05-17');

-- 3. Produktpreise (1 Eintrag pro gekauftem Stück!)
-- Apple: 5 Käufe
-- Fortlaufende Produktpreise für jeden Tag (11.05.2025–17.05.2025)
-- AAPL (id: 1)
INSERT INTO product_price (id, product_id, price, timestamp) VALUES
(1, 1, 172.00, '2025-05-11T09:00:00'),
(2, 1, 172.50, '2025-05-12T09:00:00'),
(3, 1, 173.00, '2025-05-13T09:00:00'),
(4, 1, 174.00, '2025-05-14T09:00:00'),
(5, 1, 173.00, '2025-05-15T09:00:00'),
(6, 1, 174.50, '2025-05-16T09:00:00'),
(7, 1, 175.25, '2025-05-17T09:00:00'),

-- GOOGL (id: 2)
(8, 2, 130.00, '2025-05-11T09:00:00'),
(9, 2, 131.00, '2025-05-12T09:00:00'),
(10, 2, 132.50, '2025-05-13T09:00:00'),
(11, 2, 134.00, '2025-05-14T09:00:00'),
(12, 2, 134.50, '2025-05-15T09:00:00'),
(13, 2, 135.00, '2025-05-16T09:00:00'),
(14, 2, 135.50, '2025-05-17T09:00:00'),

-- TSLA (id: 3)
(15, 3, 240.00, '2025-05-11T09:00:00'),
(16, 3, 235.00, '2025-05-12T09:00:00'),
(17, 3, 245.00, '2025-05-13T09:00:00'),
(18, 3, 210.00, '2025-05-14T09:00:00'),
(19, 3, 190.00, '2025-05-15T09:00:00'),
(20, 3, 170.00, '2025-05-16T09:00:00'),
(21, 3, 150.00, '2025-05-17T09:00:00');

-- 4. Transaktionen
INSERT INTO "transaction" (id, user_id, product_id, transaction_type, quantity, price_per_unit, total_amount, timestamp) VALUES
-- AAPL
(1, 'da8bc544-0b2a-4e8b-a913-bb22e83ff4f8', 1, 'buy', 2, 172.00, 344.00, '2025-05-11'),
(4, 'da8bc544-0b2a-4e8b-a913-bb22e83ff4f8', 1, 'sell', 1, 175.25, 175.25, '2025-05-12'),
(9, 'da8bc544-0b2a-4e8b-a913-bb22e83ff4f8', 1, 'buy', 3, 173.00, 519.00, '2025-05-15'),

-- GOOGL
(2, 'da8bc544-0b2a-4e8b-a913-bb22e83ff4f8', 2, 'buy', 2, 130.00, 260.00, '2025-05-11'),
(5, 'da8bc544-0b2a-4e8b-a913-bb22e83ff4f8', 2, 'sell', 1, 135.50, 135.50, '2025-05-12'),
(12, 'da8bc544-0b2a-4e8b-a913-bb22e83ff4f8', 2, 'buy', 1, 135.10, 135.10, '2025-05-17'),

-- TSLA
(3, 'da8bc544-0b2a-4e8b-a913-bb22e83ff4f8', 3, 'buy', 1, 240.00, 240.00, '2025-05-11'),
(6, 'da8bc544-0b2a-4e8b-a913-bb22e83ff4f8', 3, 'buy', 2, 245.00, 490.00, '2025-05-13'),
(7, 'da8bc544-0b2a-4e8b-a913-bb22e83ff4f8', 3, 'sell', 1, 210.00, 210.00, '2025-05-14'),
(8, 'da8bc544-0b2a-4e8b-a913-bb22e83ff4f8', 3, 'sell', 1, 190.00, 190.00, '2025-05-15'),
(10, 'da8bc544-0b2a-4e8b-a913-bb22e83ff4f8', 3, 'buy', 2, 170.00, 340.00, '2025-05-16'),
(11, 'da8bc544-0b2a-4e8b-a913-bb22e83ff4f8', 3, 'sell', 1, 150.00, 150.00, '2025-05-17');

-- 5. user_product: 1 Eintrag pro Aktie im Besitz
-- AAPL: 5 - 1 = 4
INSERT INTO user_product (id, user_id, product_id, purchase_price, purchase_date) VALUES
(1, 'da8bc544-0b2a-4e8b-a913-bb22e83ff4f8', 1, 172.00, '2025-05-11'),
(2, 'da8bc544-0b2a-4e8b-a913-bb22e83ff4f8', 1, 173.00, '2025-05-15'),
(3, 'da8bc544-0b2a-4e8b-a913-bb22e83ff4f8', 1, 173.00, '2025-05-15'),
(4, 'da8bc544-0b2a-4e8b-a913-bb22e83ff4f8', 1, 173.00, '2025-05-15'),

-- GOOGL: 3 - 1 = 2
(5, 'da8bc544-0b2a-4e8b-a913-bb22e83ff4f8', 2, 130.00, '2025-05-11'),
(6, 'da8bc544-0b2a-4e8b-a913-bb22e83ff4f8', 2, 135.10, '2025-05-17'),

-- TSLA: 6 - 3 = 3
(7, 'da8bc544-0b2a-4e8b-a913-bb22e83ff4f8', 3, 245.00, '2025-05-13'),
(8, 'da8bc544-0b2a-4e8b-a913-bb22e83ff4f8', 3, 170.00, '2025-05-16'),
(9, 'da8bc544-0b2a-4e8b-a913-bb22e83ff4f8', 3, 248.00, '2025-05-16');
