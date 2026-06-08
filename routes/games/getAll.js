import * as game from "../../data/games.js";

export const getAll = (req, res) => {
  res.header("Content-type", "application/json");
  const isFull = req.query.include === "full";
  const contents = isFull
    ? game.getAll()
    : game.getAll().map(item => item.slug);

  res.json(contents);
};