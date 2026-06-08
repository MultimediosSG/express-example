import * as game from "../../data/games.js";

export const random =  (req, res) => {
  const randomGame = game.getRandom();
  res.json(randomGame);
};