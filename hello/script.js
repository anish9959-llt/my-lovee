
/* =====================================
   SETTINGS
===================================== */

const correctPasscode = "0816";

let enteredPasscode = "";
let isUnlocking = false;

const lockScreen = document.getElementById("lock");
const display = document.getElementById("passcodeDisplay");
const lockMessage = document.getElementById("lockMessage");

const flowerIntro = document.getElementById("flowerIntro");
const flowerRings = document.getElementById("flowerRings");


/* =====================================
   CREATE THE FLOWER RINGS
===================================== */

const ringRadii = [8, 16, 24, 32, 40, 48, 56, 64];

const ringNames = [
    "one",
    "two",
    "three",
    "four",
    "five",
    "six",
    "seven",
    "eight"
];

const flowerColors = [
    "#e9b9bd",
    "#f2cbd0",
    "#dba5ad",
    "#f6d9d8",
    "#d8a1a8",
    "#fff0e8",
    "#c98f9a",
    "#edc2b8"
];

function createFlowerAnimation() {

    // Clear any previous animation elements.
    flowerRings.innerHTML = "";

    ringRadii.forEach((radius, ringIndex) => {

        const ring = document.createElement("div");

        ring.classList.add(
            "flower-ring",
            `ring-${ringNames[ringIndex]}`
        );

        // Each ring contains 48 individual flowers.
        for (let i = 0; i < 48; i++) {

            const flower = document.createElement("span");

            flower.classList.add("flower");

            const angle = i * 7.5;

            flower.style.setProperty(
                "--angle",
                `${angle}deg`
            );

            flower.style.setProperty(
                "--radius",
                `${radius}vmax`
            );

            // Each flower gets its own soft pink shade.
            const flowerColor =
                flowerColors[
                    Math.floor(Math.random() * flowerColors.length)
                ];

            flower.style.setProperty(
                "--petal-color",
                flowerColor
            );

            // Create five petals using CSS shapes.
            for (let petalIndex = 0; petalIndex < 5; petalIndex++) {

                const petal = document.createElement("i");

                petal.classList.add("petal");

                petal.style.setProperty(
                    "--petal-angle",
                    `${petalIndex * 72}deg`
                );

                flower.appendChild(petal);

            }

            // Add the flower centre.
            const center = document.createElement("i");

            center.classList.add("flower-center");

            flower.appendChild(center);

            ring.appendChild(flower);

        }

        flowerRings.appendChild(ring);

    });

}


/* =====================================
   PASSCODE DISPLAY
===================================== */

function updateDisplay() {

    const dots = display.querySelectorAll("span");

    dots.forEach((dot, index) => {

        dot.textContent =
            index < enteredPasscode.length ? "●" : "○";

    });

}


/* =====================================
   PASSCODE INPUT
===================================== */

function addNumber(number) {

    if (isUnlocking) return;

    if (enteredPasscode.length >= 4) return;

    enteredPasscode += number;

    updateDisplay();

    if (enteredPasscode.length === 4) {
        checkPasscode();
    }

}


/* =====================================
   UNLOCK WEBSITE
===================================== */

function checkPasscode() {

    if (isUnlocking || enteredPasscode.length !== 4) return;

    if (enteredPasscode !== correctPasscode) {

        lockMessage.textContent = "♡";

        enteredPasscode = "";

        updateDisplay();

        return;

    }

    isUnlocking = true;

    lockMessage.textContent = "♡";

    // Prepare the flowers.
    createFlowerAnimation();

    // Hide the passcode screen.
    lockScreen.classList.add("hide-lock");

    // Start the flower animation.
    flowerIntro.classList.add("play");

    // Wait for the rings to expand and rotate.
    // The last ring has a 0.56s delay and a 5.8s animation.
    const animationDuration = 6500;

    setTimeout(() => {

        // Fade out the flower animation.
        flowerIntro.classList.add("finished");

        // Reveal the welcome section.
        document.querySelectorAll("#flowers .reveal")
            .forEach((element, index) => {

                setTimeout(() => {
                    element.classList.add("visible");
                }, index * 250);

            });

        // Remove the flower overlay after its fade.
        setTimeout(() => {

            flowerIntro.style.display = "none";

            // Allow normal website scrolling.
            document.body.style.overflow = "auto";

        }, 1300);

        // Remove the lock screen.
        setTimeout(() => {

            lockScreen.style.display = "none";

        }, 1000);

    }, animationDuration);

}


/* =====================================
   KEYPAD BUTTONS
===================================== */

document.querySelectorAll(".key[data-number]")
    .forEach(button => {

        button.addEventListener("click", () => {

            addNumber(button.dataset.number);

        });

    });


/* CLEAR BUTTON */

document.getElementById("clearKey")
    .addEventListener("click", () => {

        if (isUnlocking) return;

        enteredPasscode = "";

        lockMessage.textContent = "♡";

        updateDisplay();

    });


/* ENTER BUTTON */

document.getElementById("enterKey")
    .addEventListener("click", () => {

        checkPasscode();

    });


/* =====================================
   KEYBOARD SUPPORT
===================================== */

document.addEventListener("keydown", event => {

    if (isUnlocking || lockScreen.style.display === "none") {
        return;
    }

    if (/^[0-9]$/.test(event.key)) {

        addNumber(event.key);

    }

    if (event.key === "Backspace") {

        enteredPasscode = enteredPasscode.slice(0, -1);

        updateDisplay();

    }

    if (event.key === "Enter") {

        checkPasscode();

    }

});


/* =====================================
   SCROLL REVEAL ANIMATIONS
===================================== */

const revealObserver = new IntersectionObserver(

    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12,
        rootMargin: "0px 0px -45px 0px"
    }

);


function startScrollAnimations() {

    const revealElements = document.querySelectorAll(
        ".screen:not(#lock) .reveal"
    );

    revealElements.forEach((element, index) => {

        // Small stagger for elements entering together.
        element.style.transitionDelay =
            `${(index % 4) * 100}ms`;

        revealObserver.observe(element);

    });

}

startScrollAnimations();


/* =====================================
   POEM NAVIGATION
===================================== */

function goToPoems() {

    document.getElementById("poems").scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

}
