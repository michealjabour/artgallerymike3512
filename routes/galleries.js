// Defines Express router endpoints for retrieving and filtering gallery records.
const express = require("express");
const { galleryRecords } = require("../utils/artLoader.js");
const { sendCollection } = require("../utils/jsonReply.js");

const router = express.Router();

router.get("/galleries", function (req, res) {
  res.json(galleryRecords);
});

router.get("/galleries/:country", function (req, res) {
  const targetCountry = req.params.country.toLowerCase();
  const results = galleryRecords.filter(function (venue) {
    return (
      venue.GalleryCountry &&
      venue.GalleryCountry.toLowerCase() === targetCountry
    );
  });

  sendCollection(
    res,
    results,
    `No galleries found in ${req.params.country}`
  );
});

module.exports = router;