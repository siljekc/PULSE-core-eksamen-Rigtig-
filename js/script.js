console.log("virker det?")

//UR-GALLERI TIL STARTSIDE//
const urBilleder = document.querySelector(".ur-billeder");
const venstrePil = document.querySelector(".venstre-pil")
const hoejrePil = document.querySelector(".hoejre-pil")

// NuvaerendeUr holder styr på hvilket billede der vises//
let nuvaerendeUr = 0;
// 0 = første billede, 1 = andet billede, 2 = tredje billede//

// Funktion til at skifte billede//
function skiftUr() {
    urBilleder.style.transform = `translateX(-${nuvaerendeUr * 100}%)`;
    opdaterPrikker();
}
//translateX bruges til at flytte billedet i x-aksen, så det næste billede vises//

// gør så der skiftes til næste ur i rækken når der klikkes på højre//
hoejrePil.addEventListener("click", function() {
    nuvaerendeUr++;

    if (nuvaerendeUr > 2) {
        nuvaerendeUr = 0;
    }

    skiftUr();
});

// Gør så der skiftes til forrige ur når man klikker på venstre//
venstrePil.addEventListener("click", function() {
    nuvaerendeUr--;

    if (nuvaerendeUr < 0) {
        nuvaerendeUr = 2;
    }

    skiftUr();
});

//prikker under billede-galleri, som skifter ved billede-skift//
const prikker = document.querySelectorAll(".prik");
function opdaterPrikker() {
    prikker[0].classList.remove("aktiv");
    prikker[1].classList.remove("aktiv");
    prikker[2].classList.remove("aktiv");

    if(nuvaerendeUr === 0) {
        prikker[0].classList.add("aktiv");
    } else if (nuvaerendeUr === 1){
        prikker[1].classList.add("aktiv");
    } else{
        prikker[2].classList.add("aktiv");
    }
}
//aktiv= den prik som vises størst og indikerer, at det er det billede i rækken, som vises//
