let felhasznalok = [
    {
        nev:"admin",
        email:"admin@gmail.com"
    },
]

const bejelentkezes = document.getElementById("bejelenkezes")
const regisztracio = document.getElementById("regisztracio")
const jatekter = document.getElementById("jatekter")

const ujra = document.getElementById("ujra")

const valtasR = document.getElementById("valtasR")

valtasR.style.visibility = "hidden"

const bejelenkezesGomb = document.getElementById("bejelenkezesGomb")

const regisztracioGomb = document.getElementById("regisztracioGomb")

const jatekosKo = document.getElementById("jatekosKo")
jatekosKo.value = 0
const jatekosPapir = document.getElementById("jatekosPapir")
jatekosPapir.value = 1
const jatekosOllo = document.getElementById("jatekosOllo")
jatekosOllo.value = 2

const ellefelKo = document.getElementById("ellenfelKo")
const ellefelPapir = document.getElementById("ellenfelPapir")
const ellenfelOllo = document.getElementById("ellenfelOllo")

const vissza = document.getElementById("vissza")
vissza.style.visibility = "hidden"

jatekter.style.visibility = "hidden"
jatekter.style.display = "none"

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


function jatekterMegjelenes()
{
    jatekter.style.visibility = "visible"
    jatekter.style.display = "flex"

    bejelentkezes.style.visibility = "hidden"
    bejelentkezes.style.display = "none"

}

function Bejelentkezes() {
    const bejelenkezesNev = document.getElementById("bejelenkezesNev").value
    const bejelenkezesEmail = document.getElementById("bejelenkezesEmail").value

    let emailSzeleteles = bejelenkezesEmail.split("@")

    const bejelenkezesHiba = document.getElementById("bejelenkezesHiba")
    bejelenkezesHiba.style.color = "red"


        /* if(bejelenkezesNev == "" && bejelenkezesEmail == "")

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
    } */

        if (bejelenkezesNev == "" && bejelenkezesEmail == "")
        {
            bejelenkezesHiba.innerHTML = "Nem adtál meg semmilyen adatot!"
            return
        }

        if (bejelenkezesNev == "")
        {
            bejelenkezesHiba.innerHTML = "Nem adtál meg felhasználó nevet!"
            return
        }

        if (bejelenkezesEmail == "")
        {
            bejelenkezesHiba.innerHTML = "Nem adtál meg email címet!"
            return
        }

        if (bejelenkezesNev.length < 8 || bejelenkezesNev.length > 16)
        {
            bejelenkezesHiba.innerHTML = "A név nem lehet 8 karakternél kevesebb vagy 16 karakternél több!"
            return
        }


        if (emailSzeleteles.length != 2)
        {
            bejelenkezesHiba.innerHTML = "Érvénytelen email cím!"
            return
        }

        if (emailSzeleteles[0].length < 3 || emailSzeleteles[0].length > 64 || emailSzeleteles[1].length > 253)
        {
            bejelenkezesHiba.innerHTML = "Érvénytelen email cím!"
            return
        }

        if (emailSzeleteles[1].indexOf(".") == -1)
        {
            bejelenkezesHiba.innerHTML = "Érvénytelen email cím!"
            return
        }

        jatekos = bejelenkezesNev

        jatekterMegjelenes()


} 

function Regisztracio(){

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
            ellefelKo.classList.add("kijelolt")
            break;
        case 1:
            ellefelPapir.classList.add("kijelolt")
            break
        case 2:
            ellenfelOllo.classList.add("kijelolt")
            break
        default:
            break

    }
     
}

function Ellenfeleltunik()
{
            ellefelKo.classList.remove("kijelolt")

            ellefelPapir.classList.remove("kijelolt")

            ellenfelOllo.classList.remove("kijelolt")
}

function jatek()
{
    Ellenfeleltunik()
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

    jatekosPont.innerHTML = jatekos +" pontja: "+jPont
    ellenfelPont.innerHTML = "Ellenfél pontja: "+ePont

    ujra.addEventListener("click",ujrainditas)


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




function ujrainditas()
{
    Ellenfeleltunik()

    jPont = 0
    ePont = 0

    jatekosKo.addEventListener("click",jatek)
    jatekosPapir.addEventListener("click",jatek)
    jatekosOllo.addEventListener("click",jatek)

    jatekosPont.innerHTML = jatekos +" pontja: "+jPont
    ellenfelPont.innerHTML = "Ellenfél pontja: "+ePont


}