// Defines Express router endpoints for retrieving and filtering artist records.
const express = require("express");
const { artistRecords } = require("../utils/artLoader.js");
const { sendCollection } = require("../utils/jsonReply.js");

const router = express.Router();

router.get("/artists", function (req, res) {
  res.json(artistRecords);
});

router.get("/artists/year/:country/:min/:max", function (req, res) {
  const targetCountry = req.params.country.toLowerCase();
  const minYear = Number(req.params.min);
  const maxYear = Number(req.params.max);

  const results = artistRecords.filter(function (person) {
    const born = Number(person.YearOfBirth);
    return (
      person.Nationality &&
      person.Nationality.toLowerCase() === targetCountry &&
      born >= minYear &&
      born <= maxYear
    );
  });

  sendCollection(
    res,
    results,
    `No artists found from ${req.params.country} born between ${minYear} and ${maxYear}`
  );
});

router.get("/artists/:country", function (req, res) {
  const targetCountry = req.params.country.toLowerCase();
  const results = artistRecords.filter(function (person) {
    return (
      person.Nationality &&
      person.Nationality.toLowerCase() === targetCountry
    );
  });

  sendCollection(
    res,
    results,
    `No artists found from ${req.params.country}`
  );
});

module.exports = router;