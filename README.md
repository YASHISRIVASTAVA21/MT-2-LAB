# MT2 Lab Examination (Set C) &ndash; Cinema Ticket Booking Application

**Course:** Full Stack Development: Web Designing Workshop-3, Semester 3  
**Technology:** Node.js (ES Modules), Express.js, MongoDB  

This project implements a cinema ticket booking management application in two independent parts:

- **Part A (`expressApp.js`)**: Express.js REST API storing movie records in an in-memory JavaScript array.
- **Part B (`cinema.mongodb.js`)**: MongoDB queries (`Q5`&ndash;`Q9`) for inserting, querying, updating, and performing bulk operations on movie seat records.

---

## Project Structure

```text
MT-2 Lab/
|-- package.json
|-- package-lock.json
|-- .gitignore
|-- README.md
|-- expressApp.js
|-- cinema.mongodb.js
|-- screenshots/
    |-- 01-home-page.png
    |-- 02-contact-page.png
    |-- 03-api-get-responses.png
    |-- 04-api-post-put-delete.png
    |-- 05-api-errors-and-server.png
```

---

## Setup & How to Run

### Prerequisites
- Node.js (v18+ recommended; tested on `v24.13.1`)
- npm
- MongoDB / `mongosh` / MongoDB Compass (for Part B)

### Install Dependencies
```bash
npm install
```

### Run Part A (Express.js REST API)
```bash
node expressApp.js
```
Expected startup output:
```text
Express Server running at http://localhost:3000
```

You can also run it using:
```bash
npm start
```

---

## Part A: API Endpoints

| Method | Endpoint | Description | Success / Error Statuses |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Welcome HTML page for Starlight Cinema | `200` |
| `GET` | `/contact` | HTML page with cinema name, address, and show timings | `200` |
| `GET` | `/movies` | Get all movies | `200` |
| `GET` | `/movies/available` | Get movies with `seatsAvailable > 0` (defined before `/movies/:id`) | `200` |
| `GET` | `/movies/:id` | Get a single movie by `id` | `200`, `404` |
| `POST` | `/movies` | Add a new movie | `201`, `400` (missing field / invalid input / invalid JSON), `409` (duplicate `id`) |
| `PUT` | `/movies/:id` | Update movie details without changing `id` | `200`, `400` (invalid field / invalid JSON), `404` |
| `DELETE` | `/movies/:id` | Delete a movie by `id` | `200`, `404` |
| `*` | Unknown route | JSON 404 handler | `404` |

### Sample `POST /movies` Request Body
```json
{
  "id": 4,
  "title": "Mystery Manor",
  "language": "English",
  "genre": "Thriller",
  "ticketPrice": 210,
  "seatsAvailable": 35
}
```

### Sample `POST /movies` Response (`201 Created`)
```json
{
  "message": "Movie added successfully",
  "movie": {
    "id": 4,
    "title": "Mystery Manor",
    "language": "English",
    "genre": "Thriller",
    "ticketPrice": 210,
    "seatsAvailable": 35
  }
}
```

### Error Handling
- Unknown routes return `404` with `{ "message": "Route not found: <METHOD> <URL>" }`.
- Malformed JSON request bodies return `400` with `{ "message": "Invalid JSON in request body" }`.
- Any other unexpected server error returns `500` with `{ "message": "Internal server error" }`.

---

## Part B: MongoDB Queries (`cinema.mongodb.js`)

Run the script in `mongosh`:
```bash
mongosh --file cinema.mongodb.js
```
Or copy and run each block in order inside **MongoDB Compass** (`mongosh` tab) or **VS Code MongoDB Playground**.

### Queries Included
- **Setup**: Uses `cinemaDB` and inserts 6 initial movies (`id: 1` to `6`).
- **Q5 (New release)**: Inserts Hindi Sci-Fi movie `id: 7` (`"Time Loop"`, `ticketPrice: 210`, `seatsAvailable: 35`) and displays all Hindi movies.
- **Q6 (Ticket price search)**: Displays only `title` and `ticketPrice` (without `_id`) for movies with `ticketPrice` between `180` and `230` inclusive.
- **Q7 (Family shows)**: Lists `Comedy` and `Drama` movies with `seatsAvailable > 20`, sorted by `title` ascending (`A` to `Z`).
- **Q8 (Price revision)**: Increases `ticketPrice` of all English movies by `20` and adds tag `"blockbuster"` to movie `id: 1` using `$addToSet` to avoid duplicates.
- **Q9 (End-of-day seat update)**: Uses a single ordered `bulkWrite()` call to:
  1. Insert movie `id: 8` (`"Ocean Depths"`).
  2. Decrement `seatsAvailable` of movie `id: 3` by `2`.
  3. Upsert movie `id: 25` setting `ticketPrice` to `260`.
  4. Delete all movies with `seatsAvailable: 0`.

### Expected Key Outputs (Q5&ndash;Q9)
- **Q5**: Hindi movies after insert: `id: 2` (*Dil Ka Safar*), `id: 3` (*Laugh Riot*), `id: 5` (*Gaon Ki Kahani*), `id: 7` (*Time Loop*).
- **Q6**: Movies with price `180`&ndash;`230` (`title` and `ticketPrice` only): *Dil Ka Safar* (`200`), *Laugh Riot* (`180`), *Dark Alley* (`220`), *Jungle Quest* (`230`), *Time Loop* (`210`).
- **Q7**: Comedy & Drama with `seatsAvailable > 20`, sorted A&ndash;Z: *Gaon Ki Kahani* (`Drama`, `30`), *Laugh Riot* (`Comedy`, `25`).
- **Q8**: English movie prices after `+20`: *Space Voyager* (`270`, `tags: ["blockbuster"]`), *Dark Alley* (`240`), *Jungle Quest* (`250`).
- **Q9**: After `bulkWrite()`: `id: 8` inserted, `id: 3` `seatsAvailable` becomes `23`, `id: 25` upserted with `ticketPrice: 260`, and zero-seat movies (`id: 2`, `id: 6`) deleted.

> **Note:** Local `mongod`/`mongosh` binaries were not installed in the test environment, so `cinema.mongodb.js` was syntax-checked and verified logically. Run it in MongoDB Compass or `mongosh` to capture live database query screenshots if needed for submission.

---

## Screenshots

1. `screenshots/01-home-page.png` &ndash; Live `GET /` HTML page
2. `screenshots/02-contact-page.png` &ndash; Live `GET /contact` HTML page
3. `screenshots/03-api-get-responses.png` &ndash; Live `GET /movies`, `GET /movies/available`, and `GET /movies/1` responses
4. `screenshots/04-api-post-put-delete.png` &ndash; Live `POST /movies`, `PUT /movies/1`, and `DELETE /movies/1` responses
5. `screenshots/05-api-errors-and-server.png` &ndash; Server startup output and live `400` / `404` / `409` error responses

*(API screenshots render the exact JSON responses captured live from `http://localhost:3000`.)*

---

## Git Commit History

1. `Initial project setup` &ndash; `.gitignore`, `package.json`, `package-lock.json`
2. `Add Express cinema API` &ndash; `expressApp.js`
3. `Add MongoDB queries` &ndash; `cinema.mongodb.js`
4. `Add documentation and screenshots` &ndash; `README.md`, `screenshots/`
