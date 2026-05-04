const articlesContainer =
  document.getElementById("articles");

async function fetchArticles() {

  const response = await fetch(
    "/api/articles"
  );

  const articles = await response.json();

  renderArticles(articles);
}

function calculateAverage(ratings) {

  if (ratings.length === 0) {
    return 0;
  }

  const total = ratings.reduce(
    (a, b) => a + b,
    0
  );

  return (
    total / ratings.length
  ).toFixed(1);
}

function renderArticles(articles) {

  articlesContainer.innerHTML = "";

  articles.forEach((article) => {

    const average =
      calculateAverage(article.ratings);

    const card =
      document.createElement("div");

    card.classList.add("article-card");

    card.innerHTML = `
    
      <img
        src="${article.image}"
        class="article-image"
      />

      <div class="article-content">

        <div class="category">
          ${article.category}
        </div>

        <h2 class="article-title">
          ${article.title}
        </h2>

        <p class="article-text">
          ${article.content}
        </p>

        <div class="rating">
          ⭐ ${average}/5
        </div>

        <form class="note-form">

          <input
            type="text"
            placeholder="Nama"
            class="name-input"
            required
          />

          <select class="rating-input">

            <option value="5">
              ⭐⭐⭐⭐⭐
            </option>

            <option value="4">
              ⭐⭐⭐⭐
            </option>

            <option value="3">
              ⭐⭐⭐
            </option>

            <option value="2">
              ⭐⭐
            </option>

            <option value="1">
              ⭐
            </option>

          </select>

          <textarea
            placeholder="Tulis komentar..."
            class="message-input"
          ></textarea>

          <button type="submit">
            Kirim Review
          </button>

        </form>

        <div class="notes">

          ${article.notes.map(note => `

            <div class="note-item">

              <strong>
                ${note.name}
              </strong>

              <p>
                ${note.message}
              </p>

            </div>

          `).join("")}

        </div>

      </div>
    `;

    const form =
      card.querySelector(".note-form");

    form.addEventListener(
      "submit",
      async (e) => {

        e.preventDefault();

        const name =
          form.querySelector(
            ".name-input"
          ).value;

        const message =
          form.querySelector(
            ".message-input"
          ).value;

        const rating =
          parseInt(
            form.querySelector(
              ".rating-input"
            ).value
          );

        await fetch(
          `/api/articles/${article.id}/rating`,
          {
            method:"POST",

            headers:{
              "Content-Type":
              "application/json"
            },

            body:JSON.stringify({
              rating
            })
          }
        );

        await fetch(
          `/api/articles/${article.id}/note`,
          {
            method:"POST",

            headers:{
              "Content-Type":
              "application/json"
            },

            body:JSON.stringify({
              name,
              message
            })
          }
        );

        fetchArticles();
      }
    );

    articlesContainer.appendChild(card);
  });
}

fetchArticles();