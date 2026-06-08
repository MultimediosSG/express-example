import * as game from "../../data/games.js";
import schema from "./search.schema.js";

const DEFAULT = "Búsqueda inválida";

export const search = (req, res) => {
  /* validacion */
    const parsed = schema.safeParse(req.params);

  if (!parsed.success) {
    const error = parsed.error.issues[0].message ?? DEFAULT;
    return res.status(400).json({ error });
  }
  const query = parsed.data.text;

  /* busqueda */
  const results = game.search(query);

  res.json(results);
};