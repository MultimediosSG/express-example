import { DatabaseSync } from "node:sqlite";
import { cwd } from "node:process";

const db = new DatabaseSync(`${cwd()}/data/games.db`);

export const getAll = () => {
  const query = db.prepare("SELECT slug FROM games");
  return query.all();
};

export const getBySlug = slug => {
  const query = db.prepare("SELECT * FROM games WHERE slug = ?");
  return query.get(slug);
};

export const getByYear = year => {
  const query = db.prepare("SELECT slug FROM games WHERE year = ?");
  return query.all(year);
};

export const getRandom = () => {
  const query = db.prepare("SELECT * FROM games ORDER BY RANDOM() LIMIT 1");
  return query.all();
};

export const search = (text) => {
  const query = db.prepare("SELECT * FROM games WHERE name LIKE ? OR description LIKE ?");
  return query.all(`%${text}%`, `%${text}%`);
};
