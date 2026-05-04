const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use(express.static("public"));

const filePath = path.join(
  __dirname,
  "data",
  "articles.json"
);

function getArticles() {
  const data = fs.readFileSync(filePath);

  return JSON.parse(data);
}

function saveArticles(data) {
  fs.writeFileSync(
    filePath,
    JSON.stringify(data, null, 2)
  );
}

/* GET ARTIKEL */

app.get("/api/articles", (req, res) => {
  const articles = getArticles();

  res.json(articles);
});

/* TAMBAH RATING */

app.post("/api/articles/:id/rating", (req, res) => {

  const articleId = parseInt(req.params.id);

  const { rating } = req.body;

  const articles = getArticles();

  const article = articles.find(
    (a) => a.id === articleId
  );

  if (!article) {
    return res.status(404).json({
      message: "Artikel tidak ditemukan",
    });
  }

  article.ratings.push(rating);

  saveArticles(articles);

  res.json({
    message: "Rating berhasil ditambahkan",
  });
});

/* TAMBAH KOMENTAR */

app.post("/api/articles/:id/note", (req, res) => {

  const articleId = parseInt(req.params.id);

  const { name, message } = req.body;

  const articles = getArticles();

  const article = articles.find(
    (a) => a.id === articleId
  );

  if (!article) {
    return res.status(404).json({
      message: "Artikel tidak ditemukan",
    });
  }

  article.notes.push({
    name,
    message,
  });

  saveArticles(articles);

  res.json({
    message: "Komentar berhasil ditambahkan",
  });
});

app.listen(PORT, () => {
  console.log(
    `Server berjalan di http://localhost:${PORT}`
  );
});