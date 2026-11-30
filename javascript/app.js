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

jatekter.style.visibility = "hidden"
jatekter.style.display = "none"

regisztracio.style.visibility = "hidden"
regisztracio.style.display = "none"



bejelenkezesGomb.addEventListener("click",Bejelentkezes)

function Bejelentkezes() {
    const bejelenkezesNev = document.getElementById("bejelenkezesNev").value
    const bejelenkezesEmail = document.getElementById("bejelenkezesEmail").value
    const bejelenkezesHiba = document.getElementById("bejelenkezesHiba").innerHTML = ""

    for (let i = 0; i < felhasznalok.length; i++)
    {
        if(bejelenkezesNev == felhasznalok[i].nev && bejelenkezesEmail == felhasznalok[i].email)
        {
            bejelentkezes.style.visibility = "hidden"
            bejelentkezes.style.display = "none"
            
            jatekter.style.visibility = "visible"
            jatekter.style.display = "flex"

            document.getElementById("bejelenkezesNev").value = ""
            document.getElementById("bejelenkezesEmail").value = ""

        }
        else if(bejelenkezesNev != felhasznalok[i].nev && bejelenkezesEmail == felhasznalok[i].email)
        {
            bejelenkezesHiba.innerHTML = "Hibás felhasználó név!"
        }
    }
} 

