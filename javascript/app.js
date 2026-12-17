let felhasznalok
let felhasznalokMentes

let adat

function felhasznalokBetoltese()
{
    const lista = JSON.parse(localStorage.getItem("adatok") ?? "[]")
    return Array.isArray(lista) ? lista : []
}



function felhasznalokMentese(lista)
{
    localStorage.setItem("adatok", JSON.stringify(lista))
}

let emailcim

let container
let form
let jatekter
let ValtasR
let ValtasB
let ujra
let Gomb

let nevInput
let emailInput
let Hiba

let regisztracioNev
let regisztracioEmail
let emailSzeleteles

let BejelentkezesNev
let BejelentkezesEmail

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

let hely

let jPont = 0
let ePont = 0

let jatekos

let ranglistaGomb
let ranglista
let ranglistaLista
let ranglistaVissza

document.addEventListener("DOMContentLoaded", (event) =>{
    
    superadminLetrehozasa()

    function superadminLetrehozasa(){
{
    adat = felhasznalokBetoltese()

    if (!adat.some(elem => elem.name === "superadmin"))
    {
        adat.push({
            name: "superadmin",
            email: "superadmin@gmail.com",
            pont: 0 
        })
        felhasznalokMentese(adat)
    }
    }
}
    
    ranglista = document.getElementById("ranglista")

    ranglistaGomb = document.getElementById("ranglistaGomb")

    ranglistaLista = document.getElementById("ranglistaLista")

    ranglistaVissza = document.getElementById("ranglistaVissza")

    ranglista.style.display = "none"

    ranglistaGomb.addEventListener("click", Rangsor)
    ranglistaVissza.addEventListener("click", RangsorBezaras)

    container = document.getElementById("container")
    container.classList.add("oldalszele")
    form = document.getElementById("form")
    jatekter = document.getElementById("jatekter")
    
    ValtasR = document.getElementById("ValtasR")

    ValtasB = document.getElementById("ValtasB")

    ValtasB.style.visibility = "hidden"
    ValtasB.style.display = "none"

    ValtasR.addEventListener("click",ValtR)

    ValtasB.addEventListener("click",ValtB)

    ujra = document.getElementById("ujra")

    nevInput = document.getElementById("Nev")
    emailInput = document.getElementById("email")
    Hiba = document.getElementById("Hiba")


    Gomb = document.getElementById("Gomb")
    Gomb.value = "Bejentkezés"
    Gomb.addEventListener("click", Bejelentkezes)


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


    jatekosPont = document.getElementById("jatekosPont")
    jP = document.getElementById("jP")
    ellenfelPont = document.getElementById("ellenfelPont")
    eP = document.getElementById("eP")
    allas = document.getElementById("allas")



    jatekosKo.addEventListener("click",jatek)
    jatekosPapir.addEventListener("click",jatek)
    jatekosOllo.addEventListener("click",jatek)

})


function ValtB()
{
    Gomb.value = "Bejelenkezés"

    ValtasR.style.visibility = "visible"
    ValtasR.style.display = "flex"
    ValtasR.style.textAlign = "center"

    ValtasB.style.visibility = "hidden"
    ValtasB.style.display = "none"

    Gomb.removeEventListener("click",Regisztarcio)
    Gomb.addEventListener("click", Bejelentkezes)

}

function ValtR()
{
    Gomb.value = "Regisztrácó"

    ValtasB.style.visibility = "visible"
    ValtasB.style.display = "flex"
    ValtasB.style.textAlign = "center"

    ValtasR.style.visibility = "hidden"
    ValtasR.style.display = "none"

    Gomb.addEventListener("click",Regisztarcio)
    Gomb.removeEventListener("click", Bejelentkezes)

}



function jatekterMegjelenes()
{
    jatekter.style.visibility = "visible"
    jatekter.style.display = "flex"

    form.style.visibility = "hidden"
    form.style.display = "none"

}

function Regisztarcio() {


    try
    {
    regisztracioNev = nevInput.value
    regisztracioEmail = emailInput.value
    emailSzeleteles = regisztracioEmail.split("@")

    Hiba.style.color = "red"

         
    if (regisztracioNev == "" && regisztracioEmail == "") {
        throw "Nem adtál meg semmilyen adatot!"

    }

    if (regisztracioNev == "") {
        throw "Nem adtál meg felhasználó nevet!"
    }

    if (regisztracioEmail == "") {
        throw "Nem adtál meg email címet!"
    }

    if (regisztracioNev.length < 8 || regisztracioNev.length >= 20) {
        throw "A név nem lehet 8 karakternél kevesebb vagy 20 karakternél több!"

    }

    if (/\s/.test(regisztracioNev)) {
        throw "A név nem tartalmazhat szóközt!"
    }

    for(let i = 0;i<regisztracioNev.length;i++)
    {
        if(!(isNaN(regisztracioNev[i])))
        {
            throw "A név nem tartalmazhat számot!"
        }
    }

    if (/[^\p{L}]/u.test(regisztracioNev)) {
        throw "A név nem tartalmazhat speciális karaktert!"
    }

    if (emailSzeleteles.length != 2) {
        throw "Nem megfelelő email formátum"

    }

    if (emailSzeleteles[0].length < 3 || emailSzeleteles[0].length > 64 || emailSzeleteles[1].length > 253) {
        throw "Érvénytelen email cím hossza!"
    }

    if (!/^[^.\s]+(\.[^.\s]+)+$/.test(emailSzeleteles[1])) {
        throw "Érvénytelen email cím végződés!"
    }

    jatekos = regisztracioNev
    emailcim = regisztracioEmail

    adat = felhasznalokBetoltese()

    if(adat.some(elem => jatekos == elem.name) || adat.some(elem => emailcim == elem.email))
    {
        throw "Ez a jákos már regsztrálva van!"
    }

    adat.push({
        name:jatekos,
        email:emailcim,
        pont:0
    })

    felhasznalokMentese(adat)

    container.classList.remove("oldalszele")
    Hiba.innerHTML = ""
    nevInput.value = ""
    emailInput.value = ""

    jatekterMegjelenes()
    ujrainditas()
    }
    catch(error)
    {
        Hiba.innerHTML = error
    }

}

function Bejelentkezes()
{
    BejelentkezesNev = nevInput.value
    BejelentkezesEmail = emailInput.value
    Hiba.style.color = "red"
    adat = felhasznalokBetoltese()

    try
    {
        if(adat.some(elem => BejelentkezesNev == elem.name && BejelentkezesEmail == elem.email) && (BejelentkezesNev != "" && BejelentkezesEmail != ""))
        {
            jatekos = BejelentkezesNev

            container.classList.remove("oldalszele")
            Hiba.innerHTML = ""
            nevInput.value = ""
            emailInput.value = ""

            jatekterMegjelenes()
            ujrainditas()
        }
        else if(BejelentkezesNev == "" && BejelentkezesEmail != "")
        {
            throw "Nem adtál meg felhasználó nevet!"
             
        }

        else if(BejelentkezesNev != "" && BejelentkezesEmail == "")
        {
            throw  "Nem adtál meg email címet!"
        }

        else if(BejelentkezesNev == "" && BejelentkezesEmail == "")
        {
            throw "Nem adtál meg semmilyen adatot!"

        }
        
        else
        {
            throw "A játékos nincs még regisztrálva"

        }
    }
    catch(error)
    {
            Hiba.innerHTML = error
    }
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

function Rangsor()
{
    console.log("Rangsor lefutott", ranglista, ranglistaLista)
    jatekter.style.visibility = "hidden"
    jatekter.style.display = "none"

    ranglista.style.visibility = "visible"
    ranglista.style.display = "flex"

    adat = felhasznalokBetoltese()

    const rendezett = adat.toSorted((a, b) =>
        (b.pont ?? 0) - (a.pont ?? 0) || a.name.localeCompare(b.name)
    )

    ranglistaLista.innerHTML = ""

    rendezett.slice(0, 10).forEach((elem, i) =>
    {
        const p = document.createElement("p")
        const nev = document.createElement("span")
        const pont = document.createElement("span")

        nev.textContent = (i + 1) + ". " + elem.name
        pont.textContent = (elem.pont ?? 0) + " pont"

        p.append(nev, pont)
        ranglistaLista.append(p)
    })
}

function RangsorBezaras()
{
    ranglista.style.visibility = "hidden"
    ranglista.style.display = "none"

    jatekter.style.visibility = "visible"
    jatekter.style.display = "flex"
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
        allas.innerHTML = jatekos + " Nyert!"
        adat = felhasznalokBetoltese()
        hely = adat.findIndex(elem => elem.name === jatekos)
        if (hely !== -1)
        {
            adat[hely].pont++
            felhasznalokMentese(adat)
        }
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

    form.style.visibility = "visible"
    form.style.display = "flex"

    container.classList.add("oldalszele")
}
