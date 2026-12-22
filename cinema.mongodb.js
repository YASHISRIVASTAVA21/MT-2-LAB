// MT2 Lab Examination (Set C) - Part B: MongoDB Queries
// Run in mongosh or MongoDB Compass / VS Code MongoDB Playground.
// In interactive mongosh shell, you can also run: use cinemaDB

use("cinemaDB");

// Clear existing documents if re-running the script from scratch
// db.movies.drop();

// Setup: Insert initial movie records
print("--- Setup: insertMany ---");
printjson(
  db.movies.insertMany([
    {
      id: 1,
      title: "Space Voyager",
      language: "English",
      genre: "Sci-Fi",
      ticketPrice: 250,
      seatsAvailable: 40,
    },
    {
      id: 2,
      title: "Dil Ka Safar",
      language: "Hindi",
      genre: "Romance",
      ticketPrice: 200,
      seatsAvailable: 0,
    },
    {
      id: 3,
      title: "Laugh Riot",
      language: "Hindi",
      genre: "Comedy",
      ticketPrice: 180,
      seatsAvailable: 25,
    },
    {
      id: 4,
      title: "Dark Alley",
      language: "English",
      genre: "Thriller",
      ticketPrice: 220,
      seatsAvailable: 10,
    },
    {
      id: 5,
      title: "Gaon Ki Kahani",
      language: "Hindi",
      genre: "Drama",
      ticketPrice: 150,
      seatsAvailable: 30,
    },
    {
      id: 6,
      title: "Jungle Quest",
      language: "English",
      genre: "Adventure",
      ticketPrice: 230,
      seatsAvailable: 0,
    },
  ])
);

// Q5. New release
// Insert a new Hindi Sci-Fi movie: id 7, "Time Loop", ticketPrice 210, seatsAvailable 35.
// Then display all Hindi movies.
print("\n--- Q5: Insert Time Loop & display all Hindi movies ---");
printjson(
  db.movies.insertOne({
    id: 7,
    title: "Time Loop",
    language: "Hindi",
    genre: "Sci-Fi",
    ticketPrice: 210,
    seatsAvailable: 35,
  })
);
printjson(db.movies.find({ language: "Hindi" }).toArray());

// Q6. Ticket price search
// Display only the title and ticketPrice of movies with ticketPrice from 180 to 230, both included.
print("\n--- Q6: Movies with ticketPrice between 180 and 230 (title & ticketPrice only) ---");
printjson(
  db.movies
    .find(
      { ticketPrice: { $gte: 180, $lte: 230 } },
      { _id: 0, title: 1, ticketPrice: 1 }
    )
    .toArray()
);

// Q7. Family shows
// List the Comedy and Drama movies that have more than 20 seatsAvailable, sorted by title from A to Z.
print("\n--- Q7: Comedy and Drama movies with seatsAvailable > 20 (sorted A-Z) ---");
printjson(
  db.movies
    .find({
      genre: { $in: ["Comedy", "Drama"] },
      seatsAvailable: { $gt: 20 },
    })
    .sort({ title: 1 })
    .toArray()
);

// Q8. Price revision
// Increase the ticketPrice of every English movie by 20.
// Then add the tag "blockbuster" to the movie with id 1, without creating duplicate tags.
print("\n--- Q8: Increase English movie prices by 20 & add 'blockbuster' tag to id 1 ---");
printjson(
  db.movies.updateMany(
    { language: "English" },
    { $inc: { ticketPrice: 20 } }
  )
);
printjson(
  db.movies.updateOne(
    { id: 1 },
    { $addToSet: { tags: "blockbuster" } }
  )
);
printjson(db.movies.find({ language: "English" }).toArray());

// Q9. End-of-day seat update
// Using a single bulkWrite() call, perform these operations in order:
// 1. Insert a movie with id 8, using details of your choice.
// 2. Reduce seatsAvailable of movie 3 by 2.
// 3. Set the ticketPrice of movie 25 to 260, creating the record if it does not exist.
// 4. Delete all movies with zero seatsAvailable.
print("\n--- Q9: End-of-day bulkWrite() update ---");
printjson(
  db.movies.bulkWrite(
    [
      {
        insertOne: {
          document: {
            id: 8,
            title: "Ocean Depths",
            language: "English",
            genre: "Documentary",
            ticketPrice: 190,
            seatsAvailable: 20,
          },
        },
      },
      {
        updateOne: {
          filter: { id: 3 },
          update: { $inc: { seatsAvailable: -2 } },
        },
      },
      {
        updateOne: {
          filter: { id: 25 },
          update: { $set: { ticketPrice: 260 } },
          upsert: true,
        },
      },
      {
        deleteMany: {
          filter: { seatsAvailable: 0 },
        },
      },
    ],
    { ordered: true }
  )
);

print("\n--- Final movies collection after Q9 ---");
printjson(db.movies.find().toArray());
