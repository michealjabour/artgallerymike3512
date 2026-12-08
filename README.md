# Gallery Collection
A Node.js and Express web service providing JSON endpoints to query paintings, artists, and museum galleries. Queries support filtering by numeric IDs, year ranges, countries, and partial titles, returning JSON messages when no matching records exist.

## Stack
- **Runtime:** Node.js
- **Framework:** Express
- **Hosting:** Render

## Live Verification Links
1. **All Paintings:** [https://artgallerymike3512.onrender.com/api/paintings](https://artgallerymike3512.onrender.com/api/paintings)
2. **Single Painting (Valid ID):** [https://artgallerymike3512.onrender.com/api/painting/433](https://artgallerymike3512.onrender.com/api/painting/433)
3. **Single Painting (Non-Numeric ID):** [https://artgallerymike3512.onrender.com/api/painting/sdfds](https://artgallerymike3512.onrender.com/api/painting/sdfds)
4. **Single Painting (Missing ID):** [https://artgallerymike3512.onrender.com/api/painting/43374534856](https://artgallerymike3512.onrender.com/api/painting/43374534856)
5. **Paintings by Gallery (Valid):** [https://artgallerymike3512.onrender.com/api/painting/gallery/7](https://artgallerymike3512.onrender.com/api/painting/gallery/7)
6. **Paintings by Gallery (Missing):** [https://artgallerymike3512.onrender.com/api/painting/gallery/43374534856](https://artgallerymike3512.onrender.com/api/painting/gallery/43374534856)
7. **Paintings by Artist (Valid):** [https://artgallerymike3512.onrender.com/api/painting/artist/106](https://artgallerymike3512.onrender.com/api/painting/artist/106)
8. **Paintings by Artist (Missing):** [https://artgallerymike3512.onrender.com/api/painting/artist/43374534856](https://artgallerymike3512.onrender.com/api/painting/artist/43374534856)
9. **Paintings by Year Range (Valid):** [https://artgallerymike3512.onrender.com/api/painting/year/1850/1900](https://artgallerymike3512.onrender.com/api/painting/year/1850/1900)
10. **Paintings by Year Range (Inverted):** [https://artgallerymike3512.onrender.com/api/painting/year/1900/1850](https://artgallerymike3512.onrender.com/api/painting/year/1900/1850)
11. **Paintings by Year Range (Empty Range):** [https://artgallerymike3512.onrender.com/api/painting/year/2200/2400](https://artgallerymike3512.onrender.com/api/painting/year/2200/2400)
12. **Paintings by Title (Valid):** [https://artgallerymike3512.onrender.com/api/painting/title/self](https://artgallerymike3512.onrender.com/api/painting/title/self)
13. **Paintings by Title (No Match):** [https://artgallerymike3512.onrender.com/api/painting/title/dfjkghdfkgh](https://artgallerymike3512.onrender.com/api/painting/title/dfjkghdfkgh)
14. **All Artists:** [https://artgallerymike3512.onrender.com/api/artists](https://artgallerymike3512.onrender.com/api/artists)
15. **Artists by Country (Valid):** [https://artgallerymike3512.onrender.com/api/artists/Netherlands](https://artgallerymike3512.onrender.com/api/artists/Netherlands)
16. **Artists by Country (No Match):** [https://artgallerymike3512.onrender.com/api/artists/sdfjjsdf](https://artgallerymike3512.onrender.com/api/artists/sdfjjsdf)
17. **Artists by Country & Birth Years (Valid):** [https://artgallerymike3512.onrender.com/api/artists/year/France/1800/1900](https://artgallerymike3512.onrender.com/api/artists/year/France/1800/1900)
18. **Artists by Country & Birth Years (Invalid Country):** [https://artgallerymike3512.onrender.com/api/artists/year/dsfdskj/1800/1900](https://artgallerymike3512.onrender.com/api/artists/year/dsfdskj/1800/1900)
19. **Artists by Country & Birth Years (Inverted Years):** [https://artgallerymike3512.onrender.com/api/artists/year/France/1900/1700](https://artgallerymike3512.onrender.com/api/artists/year/France/1900/1700)
20. **All Galleries:** [https://artgallerymike3512.onrender.com/api/galleries](https://artgallerymike3512.onrender.com/api/galleries)
21. **Galleries by Country (Valid):** [https://artgallerymike3512.onrender.com/api/galleries/france](https://artgallerymike3512.onrender.com/api/galleries/france)
22. **Galleries by Country (No Match):** [https://artgallerymike3512.onrender.com/api/galleries/kcvhvxchbkcj](https://artgallerymike3512.onrender.com/api/galleries/kcvhvxchbkcj)

## Repository Organization
- `server.js` — Sets up the Express instance, mounts API route modules, handles unknown paths, and starts the HTTP listener.
- `routes/paintings.js` — Router handling all `/api/paintings` and `/api/painting/...` endpoints.
- `routes/artists.js` — Router handling `/api/artists` and country/birth-year filter routes.
- `routes/galleries.js` — Router handling `/api/galleries` and country filter routes.
- `utils/artLoader.js` — Reads and parses `artists.json`, `galleries.json`, and `paintings-nested.json` on startup.
- `utils/jsonReply.js` — Shared helpers for outputting matched JSON records or fallback not-found.
- `data/` — JSON datasets.

## Supported Routes
| HTTP Method | Path | Behavior |
| :--- | :--- | :--- |
| `GET` | `/api/paintings` | Returns all painting records. |
| `GET` | `/api/painting/:id` | Returns the single painting matching `paintingID`. |
| `GET` | `/api/painting/gallery/:id` | Returns all paintings located in `galleryID`. |
| `GET` | `/api/painting/artist/:id` | Returns all paintings created by `artistID`. |
| `GET` | `/api/painting/year/:min/:max` | Returns paintings created between `:min` and `:max` inclusive. |
| `GET` | `/api/painting/title/:text` | Case-insensitive substring search across painting titles. |
| `GET` | `/api/artists` | Returns all artist records. |
| `GET` | `/api/artists/:country` | Case-insensitive filter for artists matching `:country`. |
| `GET` | `/api/artists/year/:country/:min/:max` | Case-insensitive filter for artists from `:country` born between `:min` and `:max`. |
| `GET` | `/api/galleries` | Returns all gallery records. |
| `GET` | `/api/galleries/:country` | Case-insensitive filter for galleries located in `:country`. |
