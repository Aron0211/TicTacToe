let lepesekSzama = 0;
let adottJatekos = "X";

const mezok = document.getElementsByClassName("mezo");
const gombElem = document.getElementById("gomb");
const szoveg = document.querySelector(" main p")


for (let index = 0; index < 9; index++) {
    mezok[index].addEventListener("click", kattintas)

}

function kattintas(event) {
    if (event.target.textContent == "") {
        if (lepesekSzama % 2 == 0) {
            event.target.textContent = "X"
            event.target.classList.add("X")
            adottJatekos = "O"
        } else {
            event.target.textContent = "O"
            event.target.classList.add("O")
            adottJatekos = "X"
        }

        lepesekSzama++
        szoveg.textContent = "Az " + adottJatekos + " játékos következik!"
        
    }
}





gombElem.addEventListener("click", ujJatekKezdese)

function ujJatekKezdese() {
    for (let index = 0; index < mezok.length; index++) {
        mezok[index].textContent = ""
    }

    adottJatekos = "X"
    lepesekSzama = 0
    szoveg.textContent = "Az " + adottJatekos + " játékos következik!"
}



