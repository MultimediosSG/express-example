import * as game from "../../data/games.js";

const notFound = (res, message) => {
  return res.status(404).json({ error: message });
}

export const getBySlug = (req, res) => {
  const selectedGame = game.getBySlug(req.params.slug);

  if (!selectedGame)
    return notFound(res, "Game not found");

  res.json(selectedGame);
};