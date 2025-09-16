// Funkce pro stažení čísla z id="books_read" jako CSV
function downloadBooksReadCSV() {
    const booksReadElem = document.getElementById("books_read");
    if (!booksReadElem) {
        alert("Element s id 'books_read' nebyl nalezen.");
        return;
    }
    const value = booksReadElem.textContent || booksReadElem.value || "";
    const csvContent = `books_read\n${value}`;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "books_read.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Volání funkce například tlačítkem:
// <button onclick="downloadBooksReadCSV()">Stáhnout do Excelu</button>
const button = document.getElementById("start_button");
if (button) {
    button.addEventListener("click", function() {
        setTimeout(() => {
            const now = new Date();
            alert("Váš čas skončil");
        }, 500 * 60 * 1000); // 500 sekund v milisekundách
    });
}

let pocitadlo = 0;

let highest_Score = localStorage.getItem("highest_score") ? parseInt(localStorage.getItem("highest_score")) : 0;


function updatePercent() {
    let percent = pocitadlo / 20 * 100;
    percent = percent.toFixed(2);
    if (document.getElementById("percent")) {
        document.getElementById("percent").innerHTML = percent + "%";
    }
}

function playSoundOK() {
  let audio = new Audio("C:/Users/Richard Změlík/Desktop/noc vědců 2025/sounds/yeas.mp3"); // cesta k souboru
  audio.play();
}

function playSoundNO(){
    let audio = new Audio("C:/Users/Richard Změlík/Desktop/noc vědců 2025/sounds/no.mp3"); // cesta k souboru
    audio.play();
}

function updateHighestScore() {
    if (pocitadlo > highest_Score) {
        highest_Score = pocitadlo;
        localStorage.setItem("highest_score", highest_Score);
    }
    if (document.getElementById("highest_score")) {
        document.getElementById("highest_score").innerHTML = highest_Score;
    }
}

// Inicializace zobrazení highest score při načtení stránky
if (document.getElementById("highest_score")) {
    document.getElementById("highest_score").innerHTML = highest_Score;
}

// Listener pro formulář kronik
const formKroniky = document.querySelectorAll('form')[0];
formKroniky.addEventListener('submit', function(e) {
    e.preventDefault();
    const selected = document.querySelector('input[name="kronika"]:checked');
    if (selected) {
        if (selected.value === "Kosmas") {
            document.getElementById("result_kroniky").innerHTML = "<span class='icon_yeas'><img src='img/smile.png' id = 'smile'></span>";
            pocitadlo++;
            playSoundOK();
        } else {
            document.getElementById("result_kroniky").innerHTML = "<span class='icon_no'><img src='img/sad.png' id = 'sad'></span>";
            playSoundNO();
            // pocitadlo se při špatné odpovědi nemění
        }
        document.getElementById("pocitadlo").innerHTML = pocitadlo;
        updatePercent()
        updateHighestScore();
    }
        
});

// Listener pro formulář autorů
const formAuthors = document.querySelectorAll('form')[1];
formAuthors.addEventListener('submit', function(e) {
    e.preventDefault();
    const selected = document.querySelector('input[name="autor"]:checked');
    if (selected) {
        if (selected.value === "Kafka") {
            document.getElementById("result_authors").innerHTML = "<span class='icon_yeas'><img src='img/smile.png' id = 'smile'></span>";
            pocitadlo++;
            playSoundOK();
        } else {
            document.getElementById("result_authors").innerHTML = "<span class='icon_no'><img src='img/sad.png' id = 'sad'></span>";
            playSoundNO();
            // pocitadlo se při špatné odpovědi nemění
        }
        document.getElementById("pocitadlo").innerHTML = pocitadlo;
        updatePercent()
        updateHighestScore();
    }
});

// Listener pro foto autorů
const formFoto = document.querySelectorAll('form')[2];
formFoto.addEventListener('submit', function(e) {
    e.preventDefault();
    const selected = document.querySelector('input[name="foto"]:checked');
    if (selected) {
        if (selected.value === "Kafka") {
            document.getElementById("result_foto").innerHTML = "<span class='icon_yeas'><img src='img/smile.png' id = 'smile'></span>";
            pocitadlo++;
            playSoundOK();
        } else {
            document.getElementById("result_foto").innerHTML = "<span class='icon_no'><img src='img/sad.png' id = 'sad'></span>";
            playSoundNO();
            // pocitadlo se při špatné odpovědi nemění
        }
        document.getElementById("pocitadlo").innerHTML = pocitadlo;
        updatePercent()
        updateHighestScore();
    }
});

// Listener pro video Herrmann
const formVideo = document.querySelectorAll('form')[3];
formVideo.addEventListener('submit', function(e) {
    e.preventDefault();
    const selected = document.querySelector('input[name="video"]:checked');
    if (selected) {
        if (selected.value === "Herrmann") {
            document.getElementById("result_video").innerHTML = "<span class='icon_yeas'><img src='img/smile.png' id = 'smile'></span>";
            pocitadlo++;
            playSoundOK();
        } else {
            document.getElementById("result_video").innerHTML = "<span class='icon_no'><img src='img/sad.png' id = 'sad'></span>";
            playSoundNO();
            // pocitadlo se při špatné odpovědi nemění
        }
        document.getElementById("pocitadlo").innerHTML = pocitadlo;
        updatePercent()
        updateHighestScore();
    }
});

// Listener pro obrázky hradů
const formCastle = document.querySelectorAll('form')[4];
formCastle.addEventListener('submit', function(e) {
    e.preventDefault();
    const selected = document.querySelector('input[name="castle"]:checked');
    if (selected) {
        if (selected.value === "Macha") {
            document.getElementById("result_picture").innerHTML = "<span class='icon_yeas'><img src='img/smile.png' id = 'smile'></span>";
            pocitadlo++;
            playSoundOK();
        } else {
            document.getElementById("result_picture").innerHTML = "<span class='icon_no'><img src='img/sad.png' id = 'sad'></span>";
            playSoundNO();
            // pocitadlo se při špatné odpovědi nemění
        }
        document.getElementById("pocitadlo").innerHTML = pocitadlo;
        updatePercent()
        updateHighestScore();
    }
});

// Listener pro Švejka
const formSvejk = document.querySelectorAll('form')[5];
formSvejk.addEventListener('submit', function(e) {
    e.preventDefault();
    const selected = document.querySelector('input[name="svejk"]:checked');
    if (selected) {
        if (selected.value === "Svejk") {
            document.getElementById("result_svejk").innerHTML = "<span class='icon_yeas'><img src='img/smile.png' id = 'smile'></span>";
            pocitadlo++;
            playSoundOK();
        } else {
            document.getElementById("result_svejk").innerHTML = "<span class='icon_no'><img src='img/sad.png' id = 'sad'></span>";
            playSoundNO();
            // pocitadlo se při špatné odpovědi nemění
        }
        document.getElementById("pocitadlo").innerHTML = pocitadlo;
        updatePercent()
        updateHighestScore();
    }
});

//Listener pro Babička
const formBabicka = document.querySelectorAll('form')[6];
formBabicka.addEventListener('submit', function(e) {
    e.preventDefault();
    const selected = document.querySelector('input[name="babicka"]:checked');
    if (selected) {
        if (selected.value === "Babicka") {
            document.getElementById("result_babicka").innerHTML = "<span class='icon_yeas'><img src='img/smile.png' id = 'smile'></span>";
            pocitadlo++;
            playSoundOK();
        } else {
            document.getElementById("result_babicka").innerHTML = "<span class='icon_no'><img src='img/sad.png' id = 'sad'></span>";
            playSoundNO();
            // pocitadlo se při špatné odpovědi nemění
        }
        document.getElementById("pocitadlo").innerHTML = pocitadlo;
        updatePercent()
        updateHighestScore();
    }
});

//Listener Hass 
const formHass = document.querySelectorAll('form')[7];
formHass.addEventListener('submit', function(e) {
    e.preventDefault();
    const selected = document.querySelector('input[name="hass"]:checked');
    if (selected) {
        if (selected.value === "bilanenmoc") {
            document.getElementById("result_hass").innerHTML = "<span class='icon_yeas'><img src='img/smile.png' id = 'smile'></span>";
            pocitadlo++;
            playSoundOK();
        } else {
            document.getElementById("result_hass").innerHTML = "<span class='icon_no'><img src='img/sad.png' id = 'sad'></span>";
            playSoundNO();
            // pocitadlo se při špatné odpovědi nemění
        }
        document.getElementById("pocitadlo").innerHTML = pocitadlo;
        updatePercent()
        updateHighestScore();
    }
});

//Listener pro autora Bílé nemoci
const formBilaNemoc = document.querySelectorAll('form')[8];
formBilaNemoc.addEventListener('submit', function(e) {
    e.preventDefault();
    const selected = document.querySelector('input[name="bilanenmoc"]:checked');
    if (selected) {
        if (selected.value === "karelcapek") {
            document.getElementById("result_bila_nemoc").innerHTML = "<span class='icon_yeas'><img src='img/smile.png' id = 'smile'></span>";
            pocitadlo++;
            playSoundOK();
        } else {
            document.getElementById("result_bila_nemoc").innerHTML = "<span class='icon_no'><img src='img/sad.png' id = 'sad'></span>";
            playSoundNO();
            // pocitadlo se při špatné odpovědi nemění
        }
        document.getElementById("pocitadlo").innerHTML = pocitadlo;
        updatePercent()
        updateHighestScore();
    }
});

//Listener pro fotky autorů
const fotoAuthor = document.querySelectorAll('form')[9];
fotoAuthor.addEventListener('submit', function(e) {
    e.preventDefault();
    const selected = document.querySelector('input[name="jaroslavseifert"]:checked');
    if (selected) {
        if (selected.value === "seifert") {
            document.getElementById("result_foto_authors").innerHTML = "<span class='icon_yeas'><img src='img/smile.png' id = 'smile'></span>";
            pocitadlo++;
            playSoundOK();
        } else {
            document.getElementById("result_foto_authors").innerHTML = "<span class='icon_no'><img src='img/sad.png' id = 'sad'></span>";
            playSoundNO();
            // pocitadlo se při špatné odpovědi nemění
        }
        document.getElementById("pocitadlo").innerHTML = pocitadlo;
        updatePercent()
        updateHighestScore();
    }
});

// Listener Slavnosti sněženek
const formSnez = document.querySelectorAll('form')[10];
formSnez.addEventListener('submit', function(e) {
    e.preventDefault();
    const selected = document.querySelector('input[name="hrabal"]:checked');
    if (selected) {
        if (selected.value === "snezenky") {
            document.getElementById("result_slavnosti_snezenek").innerHTML = "<span class='icon_yeas'><img src='img/smile.png' id = 'smile'></span>";
            pocitadlo++;
            playSoundOK();
        } else {
            document.getElementById("result_slavnosti_snezenek").innerHTML = "<span class='icon_no'><img src='img/sad.png' id = 'sad'></span>";
            playSoundNO();
            // pocitadlo se při špatné odpovědi nemění
        }
        document.getElementById("pocitadlo").innerHTML = pocitadlo;
        updatePercent()
        updateHighestScore();
    }
});

// Listener Kaligramy
const formKaligramy = document.querySelectorAll('form')[11];
formKaligramy.addEventListener('submit', function(e) {
    e.preventDefault();
    const selected = document.querySelector('input[name="antikody"]:checked');
    if (selected) {
        if (selected.value === "havel") {
            document.getElementById("result_kaligramy").innerHTML = "<span class='icon_yeas'><img src='img/smile.png' id = 'smile'></span>";
            pocitadlo++;
            playSoundOK();
        } else {
            document.getElementById("result_kaligramy").innerHTML = "<span class='icon_no'><img src='img/sad.png' id = 'sad'></span>";
            playSoundNO();
            // pocitadlo se při špatné odpovědi nemění
        }
        document.getElementById("pocitadlo").innerHTML = pocitadlo;
        updatePercent()
        updateHighestScore();
    }
});

// Kaligram_co to je?
const CotoJeKaligramy = document.querySelectorAll('form')[12];
CotoJeKaligramy.addEventListener('submit', function(e) {
    e.preventDefault();
    const selected = document.querySelector('input[name="kaligram"]:checked');
    if (selected) {
        if (selected.value === "ano") {
            document.getElementById("result_kaligramy_cotoje").innerHTML = "<span class='icon_yeas'><img src='img/smile.png' id = 'smile'></span>";
            pocitadlo++;
            playSoundOK();
        } else {
            document.getElementById("result_kaligramy_cotoje").innerHTML = "<span class='icon_no'><img src='img/sad.png' id = 'sad'></span>";
            playSoundNO();
            // pocitadlo se při špatné odpovědi nemění
        }
        document.getElementById("pocitadlo").innerHTML = pocitadlo;
        updatePercent()
        updateHighestScore();
    }
});

// "Listener Abrhám"
const formAbrham = document.querySelectorAll('form')[13];
formAbrham.addEventListener('submit', function(e) {
    e.preventDefault();
    const selected = document.querySelector('input[name="capek_film"]:checked');
    if (selected) {
        if (selected.value === "capek") {
            document.getElementById("result_capek_film").innerHTML = "<span class='icon_yeas'><img src='img/smile.png' id = 'smile'></span>";
            pocitadlo++;
            playSoundOK();
        } else {
            document.getElementById("result_capek_film").innerHTML = "<span class='icon_no'><img src='img/sad.png' id = 'sad'></span>";
            playSoundNO();
            // pocitadlo se při špatné odpovědi nemění
        }
        document.getElementById("pocitadlo").innerHTML = pocitadlo;
        updatePercent()
        updateHighestScore();
    }
});

// Listener Vyhnání Gerty Schnirch
const formVyhnani = document.querySelectorAll('form')[14];
formVyhnani.addEventListener('submit', function(e) {
    e.preventDefault();
    const selected = document.querySelector('input[name="vyhnani_gerty"]:checked');
    if (selected) {
        if (selected.value === "tuckova") {
            document.getElementById("result_vyhnani_gerty").innerHTML = "<span class='icon_yeas'><img src='img/smile.png' id = 'smile'></span>";
            pocitadlo++;
            playSoundOK();
        } else {
            document.getElementById("result_vyhnani_gerty").innerHTML = "<span class='icon_no'><img src='img/sad.png' id = 'sad'></span>";
            playSoundNO();
            // pocitadlo se při špatné odpovědi nemění
        }
        document.getElementById("pocitadlo").innerHTML = pocitadlo;
        updatePercent()
        updateHighestScore();
    }
});

// Listener pro Viewegh
const formViewegh = document.querySelectorAll('form')[15];
formViewegh.addEventListener('submit', function(e) {
    e.preventDefault();
    const selected = document.querySelector('input[name="ucastnici_zajezdu"]:checked');
    if (selected) {
        if (selected.value === "viewegh") {
            document.getElementById("result_ucastnici_zajezdu").innerHTML = "<span class='icon_yeas'><img src='img/smile.png' id = 'smile'></span>";
            pocitadlo++;
            playSoundOK();
        } else {
            document.getElementById("result_ucastnici_zajezdu").innerHTML = "<span class='icon_no'><img src='img/sad.png' id = 'sad'></span>";
            playSoundNO();
            // pocitadlo se při špatné odpovědi nemění
        }
        document.getElementById("pocitadlo").innerHTML = pocitadlo;
        updatePercent()
        updateHighestScore();
    }
});

//Listener pro zelené koně
const ZeleniKone = document.querySelectorAll('form')[16];
ZeleniKone.addEventListener('submit', function(e) {
    e.preventDefault();
    const selected = document.querySelector('input[name="zlodeji"]:checked');
    if (selected) {
        if (selected.value === "vltaviny") {
            document.getElementById("result_zlodeji").innerHTML = "<span class='icon_yeas'><img src='img/smile.png' id = 'smile'></span>";
            pocitadlo++;
            playSoundOK();
        } else {
            document.getElementById("result_zlodeji").innerHTML = "<span class='icon_no'><img src='img/sad.png' id = 'sad'></span>";
            playSoundNO();
            // pocitadlo se při špatné odpovědi nemění
        }
        document.getElementById("pocitadlo").innerHTML = pocitadlo;
        updatePercent()
        updateHighestScore();
    }
});

// Listener pro hrady
const hrady = document.querySelectorAll('form')[17];
hrady.addEventListener('submit', function(e) {
    e.preventDefault();
    const selected = document.querySelector('input[name="hrady"]:checked');
    if (selected) {
        if (selected.value === "karlstejn") {
            document.getElementById("result_hrady").innerHTML = "<span class='icon_yeas'><img src='img/smile.png' id = 'smile'></span>";
            pocitadlo++;
            playSoundOK();
        } else {
            document.getElementById("result_hrady").innerHTML = "<span class='icon_no'><img src='img/sad.png' id = 'sad'></span>";
            playSoundNO();
            // pocitadlo se při špatné odpovědi nemění
        }
        document.getElementById("pocitadlo").innerHTML = pocitadlo;
        updatePercent()
        updateHighestScore();
    }
});
// Listener libreto
const formLibreto = document.querySelectorAll('form')[18];
formLibreto.addEventListener('submit', function(e) {
    e.preventDefault();
    const selected = document.querySelector('input[name="libreto"]:checked');
    if (selected) {
        if (selected.value === "sabina") {
            document.getElementById("result_libreto").innerHTML = "<span class='icon_yeas'><img src='img/smile.png' id = 'smile'></span>";
            pocitadlo++;
            playSoundOK();
        } else {
            document.getElementById("result_libreto").innerHTML = "<span class='icon_no'><img src='img/sad.png' id = 'sad'></span>";
            playSoundNO();
            // pocitadlo se při špatné odpovědi nemění
        }
        document.getElementById("pocitadlo").innerHTML = pocitadlo;
        updatePercent()
        updateHighestScore();
    }
});

// Listener Ota Pavel
const formOtaPavel = document.querySelectorAll('form')[19];
formOtaPavel.addEventListener('submit', function(e) {
    e.preventDefault();
    const selected = document.querySelector('input[name="film"]:checked');
    if (selected) {
        if (selected.value === "pavel") {
            document.getElementById("result_film").innerHTML = "<span class='icon_yeas'><img src='img/smile.png' id = 'smile'></span>";
            pocitadlo++;
            playSoundOK();
        } else {
            document.getElementById("result_film").innerHTML = "<span class='icon_no'><img src='img/sad.png' id = 'sad'></span>";
            playSoundNO();
            // pocitadlo se při špatné odpovědi nemění
        }
        document.getElementById("pocitadlo").innerHTML = pocitadlo;
        updatePercent()
        updateHighestScore();
    }
});

