const identification = new URLSearchParams(window.location.search);
const imdbID = identification.get("id");

class Presentation {
  constructor(container) {
    this.container = document.getElementById(container);
    this.id = imdbID;
  }
  async affichagePoster() {
    const afficher = await fetch(
      `https://www.omdbapi.com/?apikey=c80d326a&i=${this.id}&plot=full`,
    );
    const affiche = await afficher.json();

    return this.image(affiche);
  }
  valeur(text) {
    return text !== "N/A" ? text : "Information indisponible";
  }
  formaterDate(texte) {
    const date = new Date(texte);
    if (!texte || texte === "N/A" || isNaN(date)) return "Non disponible";
    return date.toLocaleDateString("fr-FR");
  }

  formaterNotes(notes) {
    if (!notes || notes.length === 0) return "Non disponible";
    return notes.map((note) => `${note.Source} : ${note.Value}`).join(" · ");
  }
  image(element) {
    const poster = document.getElementById("poster");
    poster.addEventListener("error", () => {
      poster.src = "./image/placeholder.png";
    });
    poster.alt = `Affiche de ${element.Title}`;
    poster.src = element.Poster;
    document.getElementById("poster").src = element.Poster;
    document.getElementById("title").textContent = this.valeur(element.Title);
    document.getElementById("actors").textContent = this.valeur(element.Actors);
    document.getElementById("plot").textContent = this.valeur(element.Plot);
    document.getElementById("genre").textContent = this.valeur(element.Genre);
    document.getElementById("notes").textContent = this.formaterNotes(
      element.Ratings,
    );
    document.getElementById("dvd").textContent = this.formaterDate(element.DVD);
  }
}

let film = new Presentation("page-descriptive");
film.affichagePoster();
