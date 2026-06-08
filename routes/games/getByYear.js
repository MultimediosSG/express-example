import * as game from "../../data/games.js";

export const getByYear = (req, res) => {
  const games = game.getByYear(req.params.year);

  res.json(games);
};