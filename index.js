import express from "express";
import { search } from "./routes/games/search.js";
import { random } from "./routes/games/random.js";
import { getByYear } from "./routes/games/getByYear.js";
import { getBySlug } from "./routes/games/getBySlug.js";
import { getAll } from "./routes/games/getAll.js";

const app = express();

const HOST = "localhost";
const PORT = 4321;

app.get("/", (req, res) => res.send("Alo API 1.0"));
app.get("/games", getAll);
app.get("/game/:slug", getBySlug);
app.get("/year/:year", getByYear);
app.get("/random", random);
app.get("/search/:text", search);

app.use(express.static("public"));

app.use((req, res) => {
  res.status(404).json({ error: "Path not found" });
});

app.listen(PORT, HOST, () => {
  console.log(`Server at http://${HOST}:${PORT}/`)
});