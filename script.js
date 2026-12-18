console.log("javaScriptfonctionne !");

// SYSTEME DE VERIFICATION

const prenomInput = document.getElementById("prenom");
const anniversaireInput = document.getElementById("anniversaire");
const discoverButton = document.getElementById("decouvrir");
const message = document.getElementById("message");
const surpriseButton = document.getElementById("surprise-btn");
const amirAudio = document.getElementById("amirAudio");
const visitorAudio = document.getElementById("visitorAudio")
const surpriseContent = document.getElementById("surprise-content");

surpriseButton.style.display = "none";
surpriseContent.style.display ="none";

//CALCUL DU SIGNE ASTROLOGIQUE 

function getZodiacSign(date) {
    const birthDate = new Date(date + "T12:00:00");

    const day = birthDate.getDate();
    const month = birthDate.getMonth() + 1;

    if ((month === 3 && day >= 21) || (month === 4 && day <= 19))
        return "Bélier";

    if ((month === 4 && day >= 20) || (month === 5 && day <= 20))
        return "Taureau";

    if ((month === 5 && day >=21) || (month === 6 && day <= 20))
        return "Gémeaux";

    if ((month === 6 && day >= 21) || (month === 7 && day <= 22))
        return "Cancer";

    if ((month === 7 && day>= 23) || (month === 8 && day <= 22))
        return "Lion"

    if ((month === 8 && day >= 23) || (month === 9 && day <= 22))
        return "Vierge";

    if ((month === 9 && day >=23) || (month === 10 && day <= 22))
        return "Balance";

    if ((month === 10 && day >= 23) || (month === 11 && day <= 21))
        return "Scorpion";

    if ((month === 11 && day >=22) || (month === 12 && day <= 21))
        return "Sagitaire"

    if ((month === 12 && day >= 22) || (month === 1 && day <= 19))
        return "Capricorne";

    if ((month === 1 && day >= 20) || (month === 2 && day <= 18))
        return "Verseau";

    if ((month === 2 && day >= 19) || (month === 3 && day <= 20))
        return "Poissons";
}

// VERIFICATION DES INFORMATIONS

let isEmmanuella = false;

discoverButton.addEventListener(
    "click", function() {
        
        const nom = 
        prenomInput.value.trim().toLowerCase();
        const date = anniversaireInput.value;

        if (nom==="" || date === "") {
            message.textContent = "veuillez remplir votre nom et date de naissance.";

            message.classList.remove("show-message");

            void message.offsetwidth;

            message.classList.add("show-message");

            surpriseButton.style.display = "none";

            surpriseContent.style.display = "none";

            return;
        }

        if (
            introScreen.classList.contains("female-mode") &&
            nom === "emmanuella hd"
            && date === "2008-12-20") { 
                isEmmanuella = true;

                message.textContent = "Bienvenue mon amour ! Une surprise t'attend. ";

                message.classList.remove("show-message");
                void message.offsetwidth;
                message.classList.add("show-message");

                surpriseButton.style.display = "block";
            } else {

                isEmmanuella = false;

                const prenom = prenomInput.value.trim();

                const signe = getZodiacSign(date);

                message.textContent = `Bienvenue ${prenom} ! Ton signe astrologique est ${signe}.`;

                message.classList.remove("show-message");
                void message.offsetwidth;
                message.classList.add("show-message");

                surpriseButton.style.display = "block";

                surpriseContent.style.display = "none";
            }
    });

    // AFFICHER LA SURPRISE 

    surpriseButton.addEventListener("click", function() {
        amirAudio.pause();
        amirAudio.currentTime =0;
        visitorAudio.pause();
        visitorAudio.currentTime = 0;


        if (isEmmanuella) {
            amirAudio.play();
        } else {
            visitorAudio.play();
        }

        introScreen.classList.add("hidden");
        
        const envelopeScreen = document.querySelector(".envelope-screen");

        const envelopeTitle = document.querySelector("#envelope-title");
        const envelopeMessage = document.querySelector("#envelope-message");
        const emmanuellaLetter = document.getElementById("emmanuella-letter");
        const visitorLetter = document.getElementById("visitor-letter");

        if (isEmmanuella) {

            envelopeTitle.textContent = "Une lettre pour toi";

            envelopeMessage.textContent = "Pour toi,Emmanuella...";
        } else {

            envelopeTitle.textContent = "Une petite surprise";

            envelopeMessage.textContent = "Merci de visiter mon site !"; 
        }
        // AFFICHER LA BONNE LETTRE

        if (isEmmanuella) {

            emmanuellaLetter.classList.remove("hidden");

            visitorLetter.classList.add("hidden");
        } else {
            emmanuellaLetter.classList.add("hidden");

            visitorLetter.classList.remove("hidden");
        }

        envelopeScreen.classList.remove("hidden");
    });

// NAVIGATION ENTRE LES PAGES

const themeScreen = 
document.querySelector(".theme-screen");
const introScreen = 
document.querySelector(".intro-screen");
const envelopeScreen = 
document.querySelector(".envelope-screen");

const malebutton = document.getElementById("male-theme");
const femalebutton = document.getElementById("female-theme");

let sakuraInterval = null;


malebutton.addEventListener("click", function() {

    themeScreen.classList.add("hidden");

    introScreen.classList.remove("hidden");

    introScreen.classList.remove("female-mode");

    introScreen.classList.add("male-mode");
});
//CLIC SUR LE THEME FEMININ

femalebutton.addEventListener("click", function() {


    themeScreen.classList.add("hidden");

    introScreen.classList.remove("hidden");

    introScreen.classList.remove("male-mode");

    introScreen.classList.add("female-mode");

    sakuraInterval = setInterval(createSakuraPetal,300);

});
function createSakuraPetal() {

    const petal = document.createElement("div");

    petal.classList.add("sakura-petal");

    petal.style.left =Math.random() * 100 + "vw";

    petal.style.animationDelay = Math.random() * 1 + "s";

    petal.style.top = "-20px";

    petal.style.animationDuration = Math.random() * 3 + 2 + "s";

    document.body.appendChild(petal);

}
// RETOUR A LA PAGE DES THEMES

const backButton = document.getElementById("back-to-theme");

const envelopeBackButton = document.getElementById("envelope-back-button");

backButton.addEventListener("click",function() {

    clearInterval(sakuraInterval);

    introScreen.querySelector("form").reset();
    message.textContent = "";

    message.classList.remove("show-message");

    surpriseButton.style.display = "none"
    
    introScreen.classList.add("hidden");

    introScreen.classList.remove("male-mode");

    introScreen.classList.remove("female-mode");

    themeScreen.classList.remove("hidden");
});

envelopeBackButton.addEventListener("click", function() {

    envelopeScreen.classList.add("hidden");

    introScreen.classList.remove("hidden");
})

// OUVERTURE DE L'ENVELOPPE 

const loveEnvelope = document.getElementById("loveEnvelope");

loveEnvelope.addEventListener("click" , function () {

    loveEnvelope.classList.add("open");

});
//ANIMATION DES PETITS COEURS

const heartContainer = document .querySelector("#emmanuella-letter .floating-hearts");
console.log("Conteneur des coeurs:", heartContainer);

function createFloatingHeart() {
    const heart = document.createElement("span");

    heart.classList.add("floating-heart");
    heart.textContent = "\u{1F497}";

    heart.style.left = Math.random() < 0.5? "-15px": "calc(100% - 5px)";

    heart.style.bottom = Math.random() * 80 + "%";

    heartContainer.appendChild(heart);

    setTimeout(() => {
       heart.remove(); 
    }, 4000);
}

setInterval(createFloatingHeart,700);