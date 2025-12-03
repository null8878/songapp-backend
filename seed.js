const mongoose = require("./db");
const Song = require("./models/songs");

async function seed() {
  try {
    console.log("Clearing old songs...");
    await Song.deleteMany({});

    console.log("Inserting trending songs...");

    const songs = [
      { title: "Lose Control", artist: "Teddy Swims", popularity: 10, genre: ["Pop", "Soul"] },
      { title: "Not Like Us", artist: "Kendrick Lamar", popularity: 10, genre: ["Hip-Hop", "Rap"] },
      { title: "I Had Some Help", artist: "Post Malone ft. Morgan Wallen", popularity: 9, genre: ["Country", "Pop"] },
      { title: "Espresso", artist: "Sabrina Carpenter", popularity: 9, genre: ["Pop"] },
      { title: "Beautiful Things", artist: "Benson Boone", popularity: 8, genre: ["Pop"] },
      { title: "We Can't Be Friends", artist: "Ariana Grande", popularity: 9, genre: ["Pop", "Dance"] },
      { title: "Strangers", artist: "Kenya Grace", popularity: 8, genre: ["Electronic", "Pop"] },
      { title: "Greedy", artist: "Tate McRae", popularity: 9, genre: ["Pop"] },
      { title: "My Love Mine All Mine", artist: "Mitski", popularity: 8, genre: ["Indie", "Alternative"] },
      { title: "Feather", artist: "Sabrina Carpenter", popularity: 8, genre: ["Pop"] }
    ];

    await Song.insertMany(songs);

    console.log("Seed complete!");
    process.exit(0);
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  }
}

seed();
