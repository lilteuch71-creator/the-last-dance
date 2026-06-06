const universites = {

    UPC: {

        banque: "RAWBANK",

        compte: "01024578963",

        filieres: {

            "Informatique": 1000,
            "Droit": 925,
            "Théologie": 900,
            "Médecine": 975

        }

    },

    UCC: {

        banque: "EQUITY BCDC",

        compte: "20015478963",

        filieres: {

            "Informatique": 1500,
            "Droit": 1200,
            "Théologie": 1000,
            "Médecine": 1600

        }

    },

    UNIKIN: {

        banque: "TMB",

        compte: "30547896321",

        filieres: {

            "Informatique": 850,
            "Droit": 800,
            "Théologie": 750,
            "Médecine": 1100

        }

    },

    LEADERSHIP: {

        banque: "ECOBANK",

        compte: "40125789632",

        filieres: {

            "Informatique": 1050,
            "Droit": 950,
            "Théologie": 875,
            "Médecine": 1000

        }

    }

};

document.addEventListener("DOMContentLoaded", () => {

    if (document.getElementById("inscriptionForm")) {

        initialiserInscription();

    }

    if (document.getElementById("numeroFacture")) {

        afficherFacture();

    }

});

function initialiserInscription() {

    const params = new URLSearchParams(window.location.search);

    const universite = params.get("universite");

    const champUniversite = document.getElementById("universite");

    const champBanque = document.getElementById("banque");

    const champCompte = document.getElementById("compte");

    const champFiliere = document.getElementById("filiere");

    const champFrais = document.getElementById("frais");

    const champNumero = document.getElementById("numeroInscription");

    if (universite && universites[universite]) {

        champUniversite.value = universite;

        champBanque.value = universites[universite].banque;

        champCompte.value = universites[universite].compte;

        champNumero.value =
            universite +
            "-2026-" +
            Math.floor(Math.random() * 9000 + 1000);

    }

    champFiliere.addEventListener("change", () => {

        const filiere = champFiliere.value;

        if (
            universites[universite] &&
            universites[universite].filieres[filiere]
        ) {

            champFrais.value =
                universites[universite].filieres[filiere] + " $";

        }

    });

    document
        .getElementById("inscriptionForm")
        .addEventListener("submit", enregistrerInscription);

}

function enregistrerInscription(e) {

    e.preventDefault();

    const donnees = {

        nom: document.getElementById("nom").value,

        postnom: document.getElementById("postnom").value,

        prenom: document.getElementById("prenom").value,

        universite: document.getElementById("universite").value,

        filiere: document.getElementById("filiere").value,

        numero: document.getElementById("numeroInscription").value,

        montant: document.getElementById("frais").value,

        banque: document.getElementById("banque").value,

        compte: document.getElementById("compte").value

    };

    localStorage.setItem(
        "inscriptionUniversitaire",
        JSON.stringify(donnees)
    );

    alert("Inscription validée avec succès.");

    window.location.href = "facture.html";

}

function afficherFacture() {

    const donnees = JSON.parse(
        localStorage.getItem("inscriptionUniversitaire")
    );

    if (!donnees) {

        return;

    }

    const factNom = document.getElementById("factNom");
    const factPostnom = document.getElementById("factPostnom");
    const factPrenom = document.getElementById("factPrenom");
    const factUniversite = document.getElementById("factUniversite");
    const factFiliere = document.getElementById("factFiliere");
    const factNumero = document.getElementById("factNumero");
    const factMontant = document.getElementById("factMontant");
    const factBanque = document.getElementById("factBanque");
    const factCompte = document.getElementById("factCompte");

    if (factNom) factNom.textContent = donnees.nom;
    if (factPostnom) factPostnom.textContent = donnees.postnom;
    if (factPrenom) factPrenom.textContent = donnees.prenom;

    if (factUniversite) factUniversite.textContent = donnees.universite;
    if (factFiliere) factFiliere.textContent = donnees.filiere;
    if (factNumero) factNumero.textContent = donnees.numero;

    if (factMontant) factMontant.textContent = donnees.montant;
    if (factBanque) factBanque.textContent = donnees.banque;
    if (factCompte) factCompte.textContent = donnees.compte;

    const aujourdHui = new Date();

    const factDate = document.getElementById("factDate");

    if (factDate) {

        factDate.textContent =
            aujourdHui.toLocaleDateString("fr-FR");

    }

    const numeroFacture =
        "FAC-" +
        aujourdHui.getFullYear() +
        "-" +
        Math.floor(Math.random() * 9000 + 1000);

    const zoneFacture =
        document.getElementById("numeroFacture");

    if (zoneFacture) {

        zoneFacture.textContent = numeroFacture;

    }

}