let container
let bejelentkezes
let regisztracio
let jatekter
/* let Valtas */
let ujra
let bejelenkezesGomb

let jatekosKo
let jatekosPapir
let jatekosOllo

let ellenfelImg

let vissza

let jatekosPont
let jP
let ellenfelPont
let eP
let allas

let jPont = 0
let ePont = 0

let jatekos



document.addEventListener("DOMContentLoaded", (event) =>{
container = document.getElementById("container")
container.classList.add("oldalszele")
bejelentkezes = document.getElementById("bejelenkezes")
regisztracio = document.getElementById("regisztracio")
jatekter = document.getElementById("jatekter")

/* Valtas = document.getElementsByClassName("Valtas") */

ujra = document.getElementById("ujra")


bejelenkezesGomb = document.getElementById("bejelenkezesGomb")


jatekosKo = document.getElementById("jatekosKo")
jatekosKo.value = 0
jatekosPapir = document.getElementById("jatekosPapir")
jatekosPapir.value = 1
jatekosOllo = document.getElementById("jatekosOllo")
jatekosOllo.value = 2

ellenfelImg = document.getElementById("ellenfelImg")


vissza = document.getElementById("vissza")
vissza.addEventListener("click", jatekLeallitasa)

jatekter.style.visibility = "hidden"
jatekter.style.display = "none"
regisztracio.style.visibility = "hidden"
regisztracio.style.display = "none"

jatekosPont = document.getElementById("jatekosPont")
jP = document.getElementById("jP")
ellenfelPont = document.getElementById("ellenfelPont")
eP = document.getElementById("eP")
allas = document.getElementById("allas")

/* 
Valtas[0].addEventListener("click",Valtasok)
Valtas[1].addEventListener("click",Valtasok) */



bejelenkezesGomb.addEventListener("click",Bejelentkezes)


jatekosKo.addEventListener("click",jatek)
jatekosPapir.addEventListener("click",jatek)
jatekosOllo.addEventListener("click",jatek)

})

/* 
function Valtasok()
{
    if(bejelentkezes.style.visibility == "hidden")
    {
        bejelentkezes.style.visibility = "visible"
        bejelentkezes.style.display = "flex"

        regisztracio.style.visibility = "hidden"
        regisztracio.style.display = "none"
        return
    }
    if(regisztracio.style.visibility == "hidden")
    {
        regisztracio.style.visibility = "visible"
        regisztracio.style.display = "flex"

        bejelentkezes.style.visibility = "hidden"
        bejelentkezes.style.display = "none"
        return
    }
} */

function jatekterMegjelenes()
{
    jatekter.style.visibility = "visible"
    jatekter.style.display = "flex"

    bejelentkezes.style.visibility = "hidden"
    bejelentkezes.style.display = "none"

}

function Bejelentkezes() {
    const nevInput = document.getElementById("bejelenkezesNev")
    const emailInput = document.getElementById("bejelenkezesEmail")
    const bejelenkezesHiba = document.getElementById("bejelenkezesHiba")

    const bejelenkezesNev = nevInput.value
    const bejelenkezesEmail = emailInput.value
    const emailSzeleteles = bejelenkezesEmail.split("@")

    bejelenkezesHiba.style.color = "red"

    if (bejelenkezesNev == "" && bejelenkezesEmail == "") {
        bejelenkezesHiba.innerHTML = "Nem adtál meg semmilyen adatot!"
        return
    }

    if (bejelenkezesNev == "") {
        bejelenkezesHiba.innerHTML = "Nem adtál meg felhasználó nevet!"
        return
    }

    if (bejelenkezesEmail == "") {
        bejelenkezesHiba.innerHTML = "Nem adtál meg email címet!"
        return
    }

    if (bejelenkezesNev.length < 8 || bejelenkezesNev.length >= 20) {
        bejelenkezesHiba.innerHTML = "A név nem lehet 8 karakternél kevesebb vagy 20 karakternél több!"
        return
    }

    if (/\s/.test(bejelenkezesNev)) {
        bejelenkezesHiba.innerHTML = "A név nem tartalmazhat szóközt!"
        return
    }

    for(let i = 0;i<bejelenkezesNev.length;i++)
    {
        if(!(isNaN(bejelenkezesNev[i])))
        {
            bejelenkezesHiba.innerHTML = "A név nem tartalmazhat számot!"
            return
        }
    }

    if (/[^\p{L}]/u.test(bejelenkezesNev)) {
        bejelenkezesHiba.innerHTML = "A név nem tartalmazhat speciális karaktert!"
        return
    }

    if (emailSzeleteles.length != 2) {
        bejelenkezesHiba.innerHTML = "Nem megfelelő email formátum"
        return
    }

    if (emailSzeleteles[0].length < 3 || emailSzeleteles[0].length > 64 || emailSzeleteles[1].length > 253) {
        bejelenkezesHiba.innerHTML = "Érvénytelen email cím hossza!"
        return
    }

    if (!/^[^.\s]+(\.[^.\s]+)+$/.test(emailSzeleteles[1])) {
        bejelenkezesHiba.innerHTML = "Érvénytelen email cím végződés!"
        return
    }

    jatekos = bejelenkezesNev
    container.classList.remove("oldalszele")
    bejelenkezesHiba.innerHTML = ""
    nevInput.value = ""
    emailInput.value = ""
    jatekterMegjelenes()
    ujrainditas()
}


function gombokLetiltasa()
{
    jatekosKo.removeEventListener("click",jatek)
    jatekosPapir.removeEventListener("click",jatek)
    jatekosOllo.removeEventListener("click",jatek)
}

function Ellenfelmegjelenik(szam)
{

    switch (szam)
    {
        case 0:
            ellenfelImg.src = "./img/ko.png"
            break;
        case 1:
            ellenfelImg.src = "./img/papir.png"
            break
        case 2:
            ellenfelImg.src = "./img/ollo.png"
            break

        default:

            break

    }
     
}


function jatek()
{
    let valasztott = Number(this.value)
    let Ellenfelvalaszott = Math.floor(Math.random()*3)

    Ellenfelmegjelenik(Ellenfelvalaszott)

    if (valasztott == Ellenfelvalaszott)
    {
        allas.innerHTML = "Döntettlen!"
    }
    else if ((valasztott - Ellenfelvalaszott + 3) % 3 == 1)
    {
        allas.innerHTML = "Nyertél!"
        jPont+=1
    }
    else
    {
        allas.innerHTML = "Vesztettél!"
        ePont+=1
    }

    jatekosPont.innerHTML = jatekos +" pontja"
    jP.innerHTML = jPont
    ellenfelPont.innerHTML = "Gép pontja"
    eP.innerHTML = ePont

    ujra.addEventListener("click",ujrainditas)


    if (jPont == 10){
        allas.innerHTML = jatekos+" Nyert!"
        gombokLetiltasa()
    }
    if (ePont == 10)
    {
        allas.innerHTML = "Gép Nyert!"
        gombokLetiltasa()
    }
}

function ujrainditas()
{

    ellenfelImg.src = ""

    jPont = 0
    ePont = 0

    jatekosKo.addEventListener("click",jatek)
    jatekosPapir.addEventListener("click",jatek)
    jatekosOllo.addEventListener("click",jatek)

    allas.innerHTML = ""
    jatekosPont.innerHTML = jatekos +" pontja"
    jP.innerHTML = jPont
    ellenfelPont.innerHTML = "Gép pontja"
    eP.innerHTML = ePont


}

function jatekLeallitasa()
{
    ujrainditas()

    jatekter.style.visibility = "hidden"
    jatekter.style.display = "none"

    bejelentkezes.style.visibility = "visible"
    bejelentkezes.style.display = "flex"

    container.classList.add("oldalszele")
}
