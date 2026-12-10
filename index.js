let lepesekSzama = 0;
let adottJatekos = "X";

const mezok = document.getElementsByClassName("mezo");
const gombElem = document.getElementById("gomb");
const szoveg = document.querySelector(" main p")

for (let index = 0; index < 9; index++) {
    mezok[index].addEventListener("click", kattintas)

}

function kattintas(event){
    if(event.target.textContent == ""){
        if(lepesekSzama % 2 == 0){
            event.target.textContent = "X"
        }else{
            event.target.textContent = "O"
        }
        lepesekSzama++
    }
    
}