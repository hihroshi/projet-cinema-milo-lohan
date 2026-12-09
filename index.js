class Film {
  constructor(id, containerId) {
    this.container = document.getElementById(containerId);
    this.id = id;
  }
  async affichagePoster() {
    const afficher = await fetch(
      `https://www.omdbapi.com/?apikey=c80d326a&i=${this.id}`,
    );
    const affiche = await afficher.json();

    return this.image(affiche);
  }
  async image(element) {
    const posters =
      element.Poster !== "N/A" && (await this.imageExists(element.Poster))
        ? element.Poster
        : "./image/placeholder.png";
    const article = document.createElement("a");
    const img = document.createElement("img");
    const title = document.createElement("h2");
    const plot = document.createElement("p");
    const plus = document.createElement("p");
    article.href = `movie.html?id=${this.id}`;
    img.src = posters;
    img.alt = `Affiche de ${element.Title}`;
    title.textContent = element.Title;
    plot.textContent = element.Plot;
    plus.textContent = "En savoir plus";
    plus.className = "plus";
    this.container.appendChild(article);
    article.appendChild(img);
    article.appendChild(title);
    article.appendChild(plot);
    article.appendChild(plus);
  }
  imageExists(url) {
    return new Promise((resolve) => {
      var img = new Image();
      img.addEventListener("load", () => resolve(true));
      img.addEventListener("error", () => resolve(false));
      img.src = url;
    });
  }
}
async function randomImdb() {
  try {
    const response = await fetch("./titles.json");
    const data = await response.json();
    return data[Math.floor(Math.random() * data.length)];
  } catch (error) {
    console.error("Erreur lors du chargement du JSON :", error);
  }
}
async function chargementRndm() {
  const randomId = await randomImdb();
  const film = new Film(randomId, "picture");
  film.affichagePoster();
}

chargementRndm();
chargementRndm();
chargementRndm();
chargementRndm();
document.getElementById("chargement").addEventListener("click", () => {
  for (let i = 0; i < 4; i++) {
    chargementRndm();
  }
});
