document.addEventListener("DOMContentLoaded", function () {
  // Hent formularen og beskeden ved deres ID'er
  const form = document.getElementById("kontaktFormular");
  const succesBesked = document.getElementById("succesBesked");

  if (form) {
    // Tilføj en lytter, der reagerer, når formularen sendes
    form.addEventListener("submit", function (event) {
      // Forhindrer browseren i at genindlæse siden (vigtigt!)
      event.preventDefault();

      // Skjul den komplette formular-boks
      form.style.display = "none";

      // Vis succesbeskeden
      succesBesked.style.display = "block";

      // Nulstil felterne (valgfrit)
      form.reset();
    });
  }
});
