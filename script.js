
const form = document.getElementById("hero-form");
const inputName = document.getElementById("hero-name");
const inputXp = document.getElementById("hero-xp");

const heroNameResult = document.getElementById("hero-name-result");
const heroImage = document.getElementById("hero-image");
const heroLevel = document.getElementById("hero-level");
const heroXpResult = document.getElementById("hero-xp-result");


form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = inputName.value.trim();
    let xp = Number(inputXp.value);
    let nivel = "";

    if (name === "" || inputXp.value === "" || !Number.isInteger(xp) || xp < 0) {
        alert("Por favor, informe um nome e uma quantidade válida de XP.");
        return;
    }

    if (xp <= 1000) {
        nivel = "Ferro";

    } else if (xp <= 2000) {
        nivel = "Bronze";

    } else if (xp <= 5000) {
        nivel = "Prata";

    } else if (xp <= 7000) {
        nivel = "Ouro";

    } else if (xp <= 8000) {
        nivel = "Platina";

    } else if (xp <= 9000) {
        nivel = "Ascendente";

    } else if (xp <= 10000) {
        nivel = "Imortal";

    } else {
        nivel = "Radiante";
    }

    const characterImages = {
        "Ferro": "assets/characters/ferro.jpg",
        "Bronze": "assets/characters/bronze.jpg",
        "Prata": "assets/characters/prata.jpg",
        "Ouro": "assets/characters/ouro.jpg",
        "Platina": "assets/characters/platina.jpg",
        "Ascendente": "assets/characters/ascendente.jpg",
        "Imortal": "assets/characters/imortal.jpg",
        "Radiante": "assets/characters/radiante.jpg"
    };

    heroNameResult.textContent = name;

    heroLevel.textContent = "Nível: " + nivel;

    heroXpResult.textContent = "Experiência: " + xp + " XP";

    heroImage.src = characterImages[nivel];

    heroImage.alt = "Personagem do nível " + nivel;

});
