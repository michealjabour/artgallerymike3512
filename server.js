// Entry point that configures the Express server, mounts API routers, and listens for requests.
const express = require("express");
const paintingRoutes = require("./routes/paintings.js");
const artistRoutes = require("./routes/artists.js");
const galleryRoutes = require("./routes/galleries.js");

const app = express();
const PORT = process.env.PORT || 8080;

app.get("/", function (req, res) {
  res.json({
    status: "online",
    message: "Gallery Collection active (query through /api)."
  });
});

app.use("/api", paintingRoutes);
app.use("/api", artistRoutes);
app.use("/api", galleryRoutes);

app.use(function (req, res) {
  res.status(404).json({ message: "Requested endpoint doesn't exist." });
});

app.listen(PORT, function () {
  console.log(`Server run on port ${PORT}`);
});