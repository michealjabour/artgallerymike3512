// Parses the JSON data files from  data directory into memory.
const fs = require("node:fs");
const path = require("node:path");

const dataFolder = path.join(__dirname, "..", "data");

const artistRecords = JSON.parse(
  fs.readFileSync(path.join(dataFolder, "artists.json"), "utf8")
);

const galleryRecords = JSON.parse(
  fs.readFileSync(path.join(dataFolder, "galleries.json"), "utf8")
);

const paintingRecords = JSON.parse(
  fs.readFileSync(path.join(dataFolder, "paintings-nested.json"), "utf8")
);

module.exports = {
  artistRecords,
  galleryRecords,
  paintingRecords
};