
const form = document.getElementById("ratingForm");
const button = document.getElementById("submitBtn");
const results = document.getElementById("formResults");
const clearButton = document.getElementById("clearBtn");

const laukai = form.querySelectorAll("input, select");

const telefonas = document.getElementById("phone");

telefonas.addEventListener("input", function() {
    let skaiciai = telefonas.value.replace(/\D/g, "");

    if (skaiciai.startsWith("370")) {
        skaiciai = skaiciai.substring(3);
    }
    else if (skaiciai.startsWith("8")) {
        skaiciai = skaiciai.substring(1);
    }

    skaiciai = skaiciai.substring(0, 8);

    if (skaiciai.length > 3) {
        telefonas.value = "+370 " +
            skaiciai.substring(0, 3) + " " +
            skaiciai.substring(3);
    }
    else if (skaiciai.length > 0) {
        telefonas.value = "+370 " + skaiciai;
    }
    else {
        telefonas.value = "";
    }
});



function gautiKlaidosElementa(laukas) {
    const tevai = laukas.closest(".col-md-6, .col-md-12");

    let klaida = tevai.querySelector(".klaidos-tekstas");

    if (!klaida) {
        klaida = document.createElement("small");
        klaida.className = "klaidos-tekstas";
        tevai.appendChild(klaida);
    }

    return klaida;
}


function tikrintiLauka(laukas, rodytiKlaida = false) {

    let pranesimas = "";
    const reiksme = laukas.value.trim();
    laukas.setCustomValidity("");

    if (laukas.required && reiksme === "") {
        pranesimas = "Šį lauką būtina užpildyti.";
    }

    else if (laukas.name === "name" || laukas.name === "pavard") {

        const raidziuTikrinimas = /^[\p{L}]+$/u;

        if (!raidziuTikrinimas.test(reiksme)) {
            pranesimas = "Galima naudoti tik raides.";
        }
    }

    else if (laukas.type === "email" && laukas.validity.typeMismatch) {
    pranesimas = "Įveskite tinkamą el. pašto adresą.";
    }

    
    else if (laukas.id === "phone") {
      const telefonoTikrinimas = /^\+370 6\d{2} \d{5}$/;

       if (!telefonoTikrinimas.test(reiksme)) {
         pranesimas = "Telefono numeris turi būti formato +370 6XX XXXXX.";
         }
}

    else if (laukas.tagName === "SELECT") {

        const skaicius = Number(reiksme);

        if (!Number.isInteger(skaicius) || skaicius < 1 || skaicius > 10) {
            pranesimas = "Įvertinimas turi būti nuo 1 iki 10.";
        }
    }

    laukas.setCustomValidity(pranesimas);

    const klaida = gautiKlaidosElementa(laukas);

    if (pranesimas !== "" && rodytiKlaida) {
        laukas.classList.add("laukas-klaida");
        klaida.textContent = pranesimas;
        klaida.style.display = "block";
    }

    else if (pranesimas === "") {
        laukas.classList.remove("laukas-klaida");
        klaida.textContent = "";
        klaida.style.display = "none";
    }

    return pranesimas === "";
}


function tikrintiMygtuka() {

    let visiTeisingi = true;

    laukai.forEach(function(laukas) {

        if (!laukas.validity.valid) {
            visiTeisingi = false;
        }

    });

    button.disabled = !visiTeisingi;
}


laukai.forEach(function(laukas) {
    tikrintiLauka(laukas);
});

tikrintiMygtuka();


laukai.forEach(function(laukas) {

    laukas.addEventListener("input", function() {
        tikrintiLauka(laukas, true);
        tikrintiMygtuka();
    });

    laukas.addEventListener("change", function() {
        tikrintiLauka(laukas, true);
        tikrintiMygtuka();
    });

});


form.addEventListener("submit", function(event) {

    event.preventDefault();

    let visiTeisingi = true;

    laukai.forEach(function(laukas) {

        if (!tikrintiLauka(laukas, true)) {
            visiTeisingi = false;
        }

    });

    tikrintiMygtuka();

    if (!visiTeisingi) {
        return;
    }

    const formData = new FormData(form);
    const duomenys = Object.fromEntries(formData.entries());

    console.log(duomenys);

    
    const vidurkis = (
        Number(duomenys.dizainas) +
        Number(duomenys.kompetencijos) +
        Number(duomenys.pristatymas)
    ) / 3;

    results.innerHTML = "";

    const title = document.createElement("h3");
    title.textContent = "Pateikti duomenys";
    results.appendChild(title);

    
    function pridetiRezultata(pavadinimas, reiksme) {

        const eilute = document.createElement("p");
        eilute.textContent = pavadinimas + ": " + reiksme;
        results.appendChild(eilute);
    }

    pridetiRezultata("Vardas", duomenys.name);
    pridetiRezultata("Pavardė", duomenys.pavard);
    pridetiRezultata("El. paštas", duomenys.email);
    pridetiRezultata("Telefono numeris", duomenys.phone);
    pridetiRezultata("Adresas", duomenys.address);

    pridetiRezultata("Svetainės dizainas", duomenys.dizainas);
    pridetiRezultata("Kompetencijos", duomenys.kompetencijos);
    pridetiRezultata("Prisistatymas", duomenys.pristatymas);

    const vidurkioEilute = document.createElement("h4");

    vidurkioEilute.textContent =
        duomenys.name + " " + duomenys.pavard +
        ": " + vidurkis.toFixed(2);

    results.appendChild(vidurkioEilute);
});


clearButton.addEventListener("click", function() {

    form.reset();

    results.innerHTML = "";

    laukai.forEach(function(laukas) {

        laukas.classList.remove("laukas-klaida");

        laukas.setCustomValidity("");

        const klaida = gautiKlaidosElementa(laukas);

        klaida.textContent = "";
        klaida.style.display = "none";

    });

    button.disabled = true;

});



const pradiniaiIgudziai = [
    { pavadinimas: "C++ programavimas", busena: "Planuojama", xp: 40 },
    { pavadinimas: "Skaitmeninių grandinių analizė", busena: "Planuojama", xp: 40 },
    { pavadinimas: "Mikrovaldiklio projektavimas", busena: "Mokomasi", xp: 50 },
    { pavadinimas: "Duomenų analizavimas", busena: "Mokomasi", xp: 45 },
    { pavadinimas: "Analoginių grandinių analizė", busena: "Atlikta", xp: 60 },
    { pavadinimas: "Litavimas ir komponentų montavimas", busena: "Atlikta", xp: 45 },
    { pavadinimas: "Matavimo prietaisų naudojimas", busena: "Atlikta", xp: 40 }
];


const galimosBusenos = ["Planuojama", "Mokomasi", "Atlikta"];


let igudziai = pradiniaiIgudziai.map(function(igudis) {
    return { ...igudis };
});

try {
    const issaugotiDuomenys = localStorage.getItem("igudziuDuomenys");

    if (issaugotiDuomenys !== null) {
        const duomenys = JSON.parse(issaugotiDuomenys);

        if (
            Array.isArray(duomenys) &&
            duomenys.length === pradiniaiIgudziai.length &&
            duomenys.every(function(igudis, indeksas) {
                return (
                    igudis.pavadinimas === pradiniaiIgudziai[indeksas].pavadinimas &&
                    galimosBusenos.includes(igudis.busena) &&
                    igudis.xp === pradiniaiIgudziai[indeksas].xp
                );
            })
        ) {
            igudziai = duomenys;
        }
    }
} catch (klaida) {
    console.log("Nepavyko nuskaityti išsaugotų įgūdžių duomenų.");
}

function atvaizduotiIgudzius() {

    

    const kategorijos = document.querySelectorAll(
        "#kompetencijos .sekcijos_elute"
    );

    kategorijos.forEach(function(kategorija) {
        kategorija.querySelector(".igudziu-sarasas").innerHTML = "";
    });

    
    igudziai.forEach(function(igudis, indeksas) {

        const kategorija = Array.from(kategorijos).find(function(elementas) {
            return elementas.dataset.statusas === igudis.busena;
        });

        const kortele = document.createElement("div");

        kortele.className = "skill-card";

        kortele.innerHTML = `
            <h4>${igudis.pavadinimas}</h4>

            <p>Būsena: ${igudis.busena}</p>

            <span>${igudis.xp} XP</span>

            <label
                class="igudzio-busenos-etikete"
                for="igudis-${indeksas}">
                Keisti būseną:
            </label>

            <select
                id="igudis-${indeksas}"
                class="igudzio-busena"
                data-indeksas="${indeksas}">

                ${galimosBusenos.map(function(busena) {
                    return `
                        <option value="${busena}"
                        ${busena === igudis.busena ? "selected" : ""}>
                            ${busena}
                        </option>
                    `;
                }).join("")}

            </select>
        `;

        kategorija.querySelector(".igudziu-sarasas").appendChild(kortele);

    });

}


function issaugotiIgudzius() {
    localStorage.setItem(
        "igudziuDuomenys",
        JSON.stringify(igudziai)
    );
}


function atnaujintiXP() {

    const atliktiIgudziai = igudziai.filter(function(igudis) {
        return igudis.busena === "Atlikta";
    });

    const bendrasXP = atliktiIgudziai.reduce(function(suma, igudis) {
        return suma + igudis.xp;
    }, 0);

    let lygis;
    let rangas;
    let progresoProcentai;

    if (bendrasXP < 50) {

        lygis = 1;
        rangas = "Pradedantysis";

        progresoProcentai = bendrasXP / 50 * 100;

    }

    else if (bendrasXP < 150) {

        lygis = 2;
        rangas = "Praktikantas";

        progresoProcentai = (bendrasXP - 50) / 100 * 100;

    }

    else if (bendrasXP < 300) {

        lygis = 3;
        rangas = "Specialistas";

        progresoProcentai = (bendrasXP - 150) / 150 * 100;

    }

    else {

        lygis = 4;
        rangas = "Profesionalas";

        progresoProcentai = 100;

    }

    document.getElementById("bendrasXP").textContent =
        bendrasXP + " XP";

    document.getElementById("dabartinisLygis").textContent =
        lygis;

    document.getElementById("dabartinisRangas").textContent =
        rangas;

    const progresoJuosta = document.getElementById("xpProgresoJuosta");

    progresoJuosta.style.width = progresoProcentai + "%";

    progresoJuosta.textContent =
        Math.round(progresoProcentai) + "%";

    document.getElementById("progresoTekstas").textContent =
        Math.round(progresoProcentai) + "%";

}



function atnaujintiStatistika() {

    const atliktuSkaicius = igudziai.filter(function(igudis) {
        return igudis.busena === "Atlikta";
    }).length;

    const procentas = igudziai.length === 0
        ? 0
        : Math.round(atliktuSkaicius / igudziai.length * 100);

    document.getElementById("visuIigudziuSkaicius").textContent =
        igudziai.length;

    document.getElementById("atliktuIigudziuSkaicius").textContent =
        atliktuSkaicius;

    document.getElementById("atliktuIigudziuProcentas").textContent =
        procentas + "%";

}



document.querySelector("#kompetencijos .trys_sekcijos")
    .addEventListener("change", function(event) {

        
        if (!event.target.classList.contains("igudzio-busena")) {
            return;
        }

        
        const indeksas = Number(event.target.dataset.indeksas);

        
        igudziai[indeksas].busena = event.target.value;


        issaugotiIgudzius();

        atvaizduotiIgudzius();

        atnaujintiXP();

        atnaujintiStatistika();

    });



atvaizduotiIgudzius();

atnaujintiXP();

atnaujintiStatistika();