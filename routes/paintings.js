// Defines Express router endpoints for retrieving and filtering painting records.
const express = require("express");
const { paintingRecords } = require("../utils/artLoader.js");
const { sendCollection, sendRecord } = require("../utils/jsonReply.js");

const router = express.Router();

router.get("/paintings", function (req, res) {
  res.json(paintingRecords);
});

router.get("/painting/:id", function (req, res) {
  const targetId = Number(req.params.id);
  const foundPainting = paintingRecords.find(function (item) {
    return item.paintingID === targetId;
  });

  sendRecord(
    res,
    foundPainting,
    `No painting found matching ID ${req.params.id}`
  );
});

router.get("/painting/gallery/:id", function (req, res) {
  const targetGalleryId = Number(req.params.id);
  const results = paintingRecords.filter(function (item) {
    return item.gallery && item.gallery.galleryID === targetGalleryId;
  });

  sendCollection(
    res,
    results,
    `No paintings found in gallery ID ${req.params.id}`
  );
});

router.get("/painting/artist/:id", function (req, res) {
  const targetArtistId = Number(req.params.id);
  const results = paintingRecords.filter(function (item) {
    return item.artist && item.artist.artistID === targetArtistId;
  });

  sendCollection(
    res,
    results,
    `No paintings found for artist ID ${req.params.id}`
  );
});

router.get("/painting/year/:min/:max", function (req, res) {
  const startYear = Number(req.params.min);
  const endYear = Number(req.params.max);
  const results = paintingRecords.filter(function (item) {
    return item.yearOfWork >= startYear && item.yearOfWork <= endYear;
  });

  sendCollection(
    res,
    results,
    `No paintings found created between ${startYear} and ${endYear}`
  );
});

router.get("/painting/title/:text", function (req, res) {
  const queryText = req.params.text.toLowerCase();
  const results = paintingRecords.filter(function (item) {
    return item.title && item.title.toLowerCase().includes(queryText);
  });

  sendCollection(
    res,
    results,
    `No paintings found with title containing "${req.params.text}"`
  );
});

module.exports = router;