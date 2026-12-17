// Liste des élèves classés par ordre alphabétique
const eleves = [
    "ADJALITE Espoir",
    "AKAKPO Godwin",
    "AKLAMANOU Ménélik",
    "ASSOTI Abidé",
    "ATSOGNON Sylvia",
    "BATCHASSI Roméo",
    "BENANDJA Donné",
    "BODJONA Soteria",
    "DOWANTATA Chris",
    "EDIHTCHAO Bernadette",
    "GBEDZE Ester",
    "GNADEDJOPE Barbara",
    "KEGBERI Mayi",
    "KETI Pauline",
    "KOMBATE Michel",
    "KOMBATE Réïna",
    "KOMBIANI Souméya",
    "KOUGNON Lauriane",
    "KPELOU Solime",
    "LAMBON Pascal",
    "LOYOU Valérie",
    "MOUDON Saint louis",
    "NAYODAH Kokou Frank",
    "PANASSIM Solange",
    "PERE Prosper",
    "POROKI Thibault",
    "POTCHO Honorine",
    "SARAMAKPE Ephraïme",
    "TELOU Germaine",
    "TCHARIE David",
    "TCHARIE Jacob",
    "YEMBITE Desiré",
    "YEMPANE Gabriel"
];

// Afficher les élèves
function afficherEleves(liste) {
    const zone = document.getElementById("liste-eleves");

    zone.innerHTML = "";

    liste.forEach(function(nom) {
        const bouton = document.createElement("button");

        bouton.textContent = nom;

       bouton.onclick = function() {

    document.getElementById("recherche").value = nom;

    document.getElementById("identification").hidden = true;

    document.getElementById("verification").hidden = false;

};
        zone.appendChild(bouton);
    });
}

// Barre de recherche
document.getElementById("recherche").addEventListener("input", function() {

    const recherche = this.value.toLowerCase();

    const resultat = eleves.filter(function(nom) {
        return nom.toLowerCase().includes(recherche);
    });

    afficherEleves(resultat);
});

// Afficher toute la liste au démarrage
afficherEleves(eleves);


function verifierPrenom() {

    const prenom = document
        .getElementById("reponse-prenom")
        .value.trim();

    const message = document.getElementById("message");

    if (prenom.toLowerCase() === "pascal") {

        message.textContent =
            "Félicitations ! Tu viens d'accéder aux quiz de Pascal.";

        message.style.color = "lightgreen";

        setTimeout(function() {

            document.getElementById("verification").hidden = true;

            document.getElementById("quiz").hidden = false;

        }, 1500);

    } else {

        message.textContent = "Mauvaise réponse ! Réessaie.";

        message.style.color = "red";

    }
}
let niveauDebloque = 0;
let score = 0;

// LES 7 NIVEAUX DU QUIZ

const niveauxQuiz = [
    {
        titre: "Niveau 1 - Mr WEMBOU",
        question: "Qui est l'élève préféré de Mr ?",
        choix: ["LAMBON Pascal", "GBEDZE Ester", "TCHARIE Jacob"],
        reponse: "GBEDZE Ester"
    },

    {
        titre: "Niveau 2 - Mr REDAH",
        question: "Qui a été le génie en mathématiques durant toute l'année ?",
        choix: ["GBEDZE Ester", "PERE Prosper", "TCHARIE Jacob"],
        reponse: "PERE Prosper"
    },

    {
        titre: "Niveau 3 - Mr ASSOTI",
        question: "Qui est plus allé au tableau lors du cours de sciences physiques ?",
        choix: ["TCHARIE Jacob", "ASSOTI Abidé", "KOMBATE Réïna"],
        reponse: "TCHARIE Jacob"
    },

    {
        titre: "Niveau 4 - Le menteur pro",
        question: "Entre le surnom du menteur pro parmi les profs :",
        reponse: "Saitama"
    },

    {
        titre: "Niveau 5 - Le plus aimé",
        question: "Qui est le garçon le plus aimé de tous ?",
        choix: ["Roméo", "Désiré", "Gabriel", "Pascal", "Jacob", "Godwin", "Personne"],
        reponse: "Désiré"
    },

    {
        titre: "Niveau 6 - Riche",
        question: "Qui est le plus gourmand de la classe ?",
        choix: ["Jacob", "Pascal", "Godwin", "Gabriel"],
        reponse: "Jacob"
    },

    {
        titre: "Niveau 7 - 😎",
        question: "Le prof le plus gentil, c'est qui ? Écris son nom seulement.",
        reponse: "ETSO"
    }
];

// AFFICHER LES 7 NIVEAUX
function afficherNiveaux() {
    const zone = document.getElementById("niveaux");
    zone.innerHTML = "";

    niveauxQuiz.forEach(function(niveau, index) {
        const bouton = document.createElement("button");

        bouton.textContent = niveau.titre;

        if (index <= niveauDebloque) {
            bouton.disabled = false;

            bouton.onclick = function() {
                afficherQuestion(index);
            };

        } else {
            bouton.disabled = true;
            bouton.textContent += " 🔒";
        }

        zone.appendChild(bouton);
    });
}

afficherNiveaux();
// AFFICHER UNE QUESTION

function afficherQuestion(index) {

    const niveau = niveauxQuiz[index];

    const zone = document.getElementById("zone-question");

    zone.innerHTML = "";

    const titre = document.createElement("h2");
    titre.textContent = niveau.titre;

    const question = document.createElement("p");
    question.textContent = niveau.question;

    zone.appendChild(titre);
    zone.appendChild(question);

   if (niveau.choix) {
    niveau.choix.forEach(function(choix) {
        const bouton = document.createElement("button");
        bouton.textContent = choix;

        bouton.onclick = function() {
            verifierReponse(index, choix);
        };

        zone.appendChild(bouton);
    });

    } else {
    const champ = document.createElement("input");
    champ.type = "text";
    champ.placeholder = "Entre ta réponse";

    const bouton = document.createElement("button");
    bouton.textContent = "Valider";

    bouton.onclick = function() {
        verifierReponse(index, champ.value);
    };

    zone.appendChild(champ);
    zone.appendChild(bouton);
    }
}
// VERIFIER LA REPONSE DU JOUEUR
function verifierReponse(index, reponseDonnee) {

    const niveau = niveauxQuiz[index];

    if (reponseDonnee.toLowerCase().trim() === niveau.reponse.toLowerCase()) {

        score += 7.14;

        alert("Bonne réponse ! Bravo !");

        if (index === niveauDebloque && niveauDebloque < 6) {
            niveauDebloque++;
        }

        afficherNiveaux();

    } else {

        if (index === 6) {
            score -= 5;
        } else {
            score -= 2;
        }

        alert("Mauvaise réponse ! Réessaie.");
    }

    // AFFICHER LE SCORE
    document.getElementById("score").textContent =
        "Score : " + score.toFixed(2) + " / 49.98 points";

    // CALCULER LE POURCENTAGE
    let pourcentage = (score / 49.98) * 100;

    // RESULTAT FINAL
    if (index === 6) {
        document.getElementById("score").innerHTML =
            "Score final : " + score.toFixed(2) + " / 49.98 points" +
            "<br>Pourcentage : " + pourcentage.toFixed(2) + " %" +
            "<br>Pascal vous remercie pour votre participation aux jeux !";
    }
}
// FONCTION RETOUR À L'ACCUEIL
function retourAccueil() {

    document.getElementById("identification").hidden = false;

    document.getElementById("verification").hidden = true;

    document.getElementById("quiz").hidden = true;

    document.getElementById("recherche").value = "";

    document.getElementById("reponse-prenom").value = "";

    afficherEleves(eleves);
}