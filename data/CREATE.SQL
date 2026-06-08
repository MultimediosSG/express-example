CREATE TABLE games (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  author TEXT NOT NULL,
  genre TEXT,
  year INTEGER,
  characters TEXT,      /* ⚠ NO RELACIONAL */
  enemies TEXT,         /* ⚠ NO RELACIONAL */
  image TEXT,
  slug TEXT UNIQUE NOT NULL,
  summary TEXT,
  description TEXT
);