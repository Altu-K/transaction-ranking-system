# Transaction Ranking System

## Technologies Used

- Python
- Django
- Django REST Framework
- PostgreSQL
- React
- Axios

## How to Run

Backend

pip install -r requirements.txt

python manage.py migrate

python manage.py runserver

Frontend

npm install

npm run dev

## APIs

POST /transaction

Creates a transaction.

GET /summary/<user_id>

Returns transaction summary.

GET /ranking

Returns ranked users.

## Ranking Logic

Score =
(0.7 × Total Amount)
+
(30 × Total Transactions)

This ensures that both transaction value and transaction activity contribute to ranking.

## Duplicate Prevention

request_id is unique.

Duplicate requests return an error.

transaction.atomic() is used to maintain consistency during concurrent requests.