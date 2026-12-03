# Bitezy – Food Delivery Demo (Swiggy-style)

Frontend (HTML/CSS/JS) + backend (Node.js / Express REST API).

## Run
1. Install Node.js (https://nodejs.org)
2. In this folder run:
   npm install
   npm start
3. Open http://localhost:3000

## API
| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/restaurants | List restaurants (?q=, ?veg=true, ?cuisine=) |
| GET | /api/restaurants/:id | One restaurant with menu |
| POST | /api/orders | Place order {items:[{rid,index,qty}], address} |
| GET | /api/orders | All orders |
| GET | /api/orders/:id | One order |

## Team
(Add team member names and roll numbers here)
