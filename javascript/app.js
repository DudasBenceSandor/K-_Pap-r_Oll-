let felhasznalok = [
    {
        nev:"admin",
        email:"admin@gmail.com"
    },
]

const bejelentkezes = document.getElementById("bejelenkezes")
const regisztracio = document.getElementById("regisztracio")
const jatekter = document.getElementById("jatekter")

const bejelenkezesGomb = document.getElementById("bejelenkezesGomb")

const regisztracioGomb = document.getElementById("regisztracioGomb")

const jatekosKo = document.getElementById("jatekosKo")
jatekosKo.value = 0
const jatekosPapir = document.getElementById("jatekosPapir")
jatekosPapir.value = 1
const jatekosOllo = document.getElementById("jatekosOllo")
jatekosOllo.value = 2

const vissza = document.getElementById("vissza")
vissza.style.visibility = "hidden"

bejelentkezes.style.visibility = "hidden"
bejelentkezes.style.display = "none"

regisztracio.style.visibility = "hidden"
regisztracio.style.display = "none"

const jatekosPont = document.getElementById("jatekosPont")
const ellenfelPont = document.getElementById("ellenfelPont")
const allas = document.getElementById("allas")

let jPont = 0
let ePont = 0

let jatekos


bejelenkezesGomb.addEventListener("click",Bejelentkezes)


jatekosKo.addEventListener("click",jatek)
jatekosPapir.addEventListener("click",jatek)
jatekosOllo.addEventListener("click",jatek)

function Bejelentkezes() {
    const bejelenkezesNev = document.getElementById("bejelenkezesNev").value
    const bejelenkezesEmail = document.getElementById("bejelenkezesEmail").value
    const bejelenkezesHiba = document.getElementById("bejelenkezesHiba")


        if(bejelenkezesNev == "" && bejelenkezesEmail == "")
        {
            bejelenkezesHiba.style.color = "red"
            bejelenkezesHiba.innerHTML = "Nem adtál meg semmilyen adatot!"
            return
        }

        if(bejelenkezesNev == "")
        {
            bejelenkezesHiba.style.color = "red"
            bejelenkezesHiba.innerHTML = "Nem adtál meg felhasználó nevet!"
            return
        }

        if(bejelenkezesEmail == "")
        {
            bejelenkezesHiba.style.color = "red"
            bejelenkezesHiba.innerHTML = "Nem adtál meg email címet!"
            return
        }



    for (let i = 0; i < felhasznalok.length; i++)
    {
        if(bejelenkezesNev == felhasznalok[i].nev && bejelenkezesEmail == felhasznalok[i].email)
        {
            bejelentkezes.style.visibility = "hidden"
            bejelentkezes.style.display = "none"
            
            jatekter.style.visibility = "visible"
            jatekter.style.display = "flex"

            jatekos = bejelenkezesNev

            document.getElementById("bejelenkezesNev").value = ""
            document.getElementById("bejelenkezesEmail").value = ""

        }
        else if(bejelenkezesNev != felhasznalok[i].nev && bejelenkezesEmail == felhasznalok[i].email)
        {
            bejelenkezesHiba.style.color = "red"
            bejelenkezesHiba.innerHTML = "Hibás felhasználó név!"
        }


        else if(bejelenkezesEmail != felhasznalok[i].email && bejelenkezesNev == felhasznalok[i].nev)
        {
            bejelenkezesHiba.style.color = "red"
            bejelenkezesHiba.innerHTML = "Hibás email cím!"
        }


        else if (bejelenkezesNev != felhasznalok[i].nev && bejelenkezesEmail != felhasznalok[i].email){
            bejelenkezesHiba.style.color = "red"
            bejelenkezesHiba.innerHTML = "Nem vagy még regisztrálva!"
        }
    }
} 

function Regisztracio(){

}

function gombokLetiltasa()
{
    jatekosKo.removeEventListener("click",jatek)
    jatekosPapir.removeEventListener("click",jatek)
    jatekosOllo.removeEventListener("click",jatek)
}

function jatek()
{
    let valasztott = Number(this.value)
    let Ellenfelvalaszott = Math.floor(Math.random()*3)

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

    jatekosPont.innerHTML = jatekos +" pontja: "+jPont
    ellenfelPont.innerHTML = "Ellenfél pontja: "+ePont



    if (jPont == 10){
        allas.innerHTML = jatekos+" Nyert!"
        gombokLetiltasa()
    }
    if (ePont == 10)
    {
        allas.innerHTML = "Ellenfél Nyert!"
        gombokLetiltasa()
    }
}

const ujra = document.getElementById("ujra")

ujra.addEventListener("click",ujrainditas)

function ujrainditas()
{

    jPont = 0
    ePont = 0

    jatekosKo.addEventListener("click",jatek)
    jatekosPapir.addEventListener("click",jatek)
    jatekosOllo.addEventListener("click",jatek)

    jatekosPont.innerHTML = jatekos +" pontja: "+jPont
    ellenfelPont.innerHTML = "Ellenfél pontja: "+ePont


}