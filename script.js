/* =========================
   ELEMENTS
========================= */

const opening =
    document.querySelector(".opening");

const openButton =
    document.getElementById("openButton");

const memoriesButton =
    document.getElementById("memoriesButton");

const memoryGrid =
    document.getElementById("memoryGrid");

const viewMemoriesArea =
    document.getElementById("viewMemoriesArea");

const viewMemoriesButton =
    document.getElementById("viewMemoriesButton");

const memoryViewer =
    document.getElementById("memoryViewer");

const viewerContent =
    document.getElementById("viewerContent");

const viewerTitle =
    document.getElementById("viewerTitle");

const nextMemory =
    document.getElementById("nextMemory");

const closeViewer =
    document.getElementById("closeViewer");

const memoryCards =
    document.querySelectorAll(".memory-card");

const letterButtonContainer =
    document.getElementById("letterButtonContainer");

const openLetterButton =
    document.getElementById("openLetterButton");

const letterSection =
    document.getElementById("letterSection");

const loveParticles =
    document.getElementById("loveParticles");

const penguinScene =
    document.getElementById("penguinScene");

const loveLetter =
    document.getElementById("loveLetter");

const closeLetterButton =
    document.getElementById("closeLetterButton");

const penguinText =
    document.querySelector(".penguin-text");

const penguinFinalText =
    document.getElementById("penguinSafeMessage");

/* =========================
   GLITTER
========================= */

for (let i = 0; i < 90; i++) {

    const glitter =
        document.createElement("span");

    glitter.classList.add("glitter");

    glitter.style.left =
        Math.random() * 100 + "%";

    glitter.style.top =
        Math.random() * 100 + "%";

    glitter.style.animationDelay =
        Math.random() * 5 + "s";

    glitter.style.animationDuration =
        3 + Math.random() * 4 + "s";

    opening.appendChild(glitter);
}

/* =========================
   RED MEMORY SPARKLES
========================= */

const memoriesSection =
    document.querySelector(".memories");

for (let i = 0; i < 45; i++) {

    const sparkle =
        document.createElement("span");

    sparkle.classList.add("memory-sparkle");

    if (Math.random() > 0.75) {
        sparkle.classList.add("big");
    }

    sparkle.style.left =
        Math.random() * 100 + "%";

    sparkle.style.top =
        Math.random() * 100 + "%";

    sparkle.style.animationDelay =
        Math.random() * 5 + "s";

    sparkle.style.animationDuration =
        3 + Math.random() * 4 + "s";

    memoriesSection.appendChild(
        sparkle
    );
}

/* =========================
   OPENING
========================= */

openButton.addEventListener("click", () => {

    opening.classList.add("fade-out");

    setTimeout(() => {

        document
            .querySelector(".memories")
            .scrollIntoView({
                behavior: "smooth"
            });

    }, 700);

});


/* =========================
   TAP TO SEE
========================= */

memoriesButton.addEventListener("click", () => {

    /* Reveal the memories */
    memoryGrid.classList.add("show");

    /* Hide the intro */
    document.querySelector(".memories-intro").classList.add("hide");

    /* Hide TAP TO SEE */
    memoriesButton.style.opacity = "0";

    memoriesButton.style.transform =
        "translateY(-20px) scale(.9)";

    setTimeout(() => {

        memoriesButton.style.display = "none";

    }, 500);


    /* Show CLICK HERE TO VIEW */
    setTimeout(() => {

        viewMemoriesArea.classList.add("show");

    }, 700);


    /* Move the screen to the memories */
    setTimeout(() => {

        memoryGrid.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 300);

});


/* =========================
   MEMORY SYSTEM
========================= */

let currentMemory = 0;


/* =========================
   CLICK HERE TO VIEW
========================= */

viewMemoriesButton.addEventListener("click", () => {

    currentMemory = 0;

    openMemory(currentMemory);

});


/* =========================
   MEMORY CARDS
========================= */

memoryCards.forEach((card) => {

    card.addEventListener("click", () => {

        currentMemory =
            Number(card.dataset.index);

        openMemory(currentMemory);

    });

});


/* =========================
   OPEN MEMORY
========================= */

function openMemory(index) {

    const card =
        memoryCards[index];

    if (!card) return;

    const mediaPath =
        card.dataset.media;

    const title =
        card
            .querySelector(".memory-title")
            .textContent
            .trim();


    viewerContent.innerHTML = "";


    const isVideo =
        mediaPath
            .toLowerCase()
            .endsWith(".mp4");


    if (isVideo) {

        const video =
            document.createElement("video");

        video.src =
            mediaPath;

        video.controls =
            true;

        video.autoplay =
            true;

        video.playsInline =
            true;

        viewerContent.appendChild(
            video
        );

    } else {

        const image =
            document.createElement("img");

        image.src =
            mediaPath;

        image.alt =
            "Memory";

        viewerContent.appendChild(
            image
        );

    }


    viewerTitle.textContent =
        title;


    memoryViewer.classList.add(
        "active"
    );

    document.body.style.overflow =
        "hidden";


    if (
        index ===
        memoryCards.length - 1
    ) {

        nextMemory.textContent =
            "DONE →";

    } else {

        nextMemory.textContent =
            "NEXT →";

    }

}


/* =========================
   NEXT MEMORY
========================= */

nextMemory.addEventListener("click", () => {

    if (
        currentMemory <
        memoryCards.length - 1
    ) {

        currentMemory++;

        openMemory(
            currentMemory
        );

        return;
    }


    /* =========================
       FINISHED ALL MEMORIES
    ========================= */

    closeMemory();

    setTimeout(() => {

        letterButtonContainer.classList.add(
            "show"
        );

        letterButtonContainer.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 500);

});


/* =========================
   CLOSE MEMORY
========================= */

closeViewer.addEventListener(
    "click",
    closeMemory
);


memoryViewer.addEventListener(
    "click",
    (event) => {

        if (
            event.target ===
            memoryViewer
        ) {

            closeMemory();

        }

    }
);


function closeMemory() {

    memoryViewer.classList.remove(
        "active"
    );

    viewerContent.innerHTML =
        "";

    viewerTitle.textContent =
        "";

    document.body.style.overflow =
        "";

}


/* =========================
   OPEN MY LETTER
========================= */

openLetterButton.addEventListener(
    "click",
    () => {

        startLetterReveal();

    }
);


/* =========================
   LETTER REVEAL
========================= */

function startLetterReveal() {

    letterSection.scrollIntoView({
        behavior: "smooth"
    });
setTimeout(() => {

    document.querySelector(".memories").style.display = "none";

}, 1200);

    /* =========================
       CLEAR OLD HEARTS
    ========================= */

    loveParticles.innerHTML = "";
      
    /* =========================
       CREATE HEARTS
    ========================= */

    for (let i = 0; i < 80; i++) {

        const heart =
            document.createElement("span");

        heart.classList.add(
            "love-particle"
        );

        heart.textContent =
            "❤️";

        heart.style.left =
            Math.random() * 100 + "%";

        heart.style.animationDelay =
            Math.random() * 1.8 + "s";

        heart.style.fontSize =
            14 +
            Math.random() * 20 +
            "px";

        loveParticles.appendChild(
            heart
        );

    }


    /* =========================
       RESET PENGUIN
    ========================= */

    penguinScene.classList.remove(
        "open-backpack"
    );

    penguinScene.classList.remove(
        "show"
    );

    loveLetter.classList.remove(
        "show"
    );
penguinText.style.display = "";

penguinFinalText.classList.remove(
    "show"
);

    penguinScene.style.opacity =
        "";

    penguinScene.style.transform =
        "";


    /* =========================
       BRING PENGUIN
    ========================= */

    setTimeout(() => {

        penguinScene.classList.add(
            "show"
        );

    }, 2000);


    /* =========================
       OPEN BACKPACK
    ========================= */

    setTimeout(() => {

        penguinScene.classList.add(
            "open-backpack"
        );

    }, 2800);


    /* =========================
       MOVE PENGUIN AWAY
    ========================= */

    setTimeout(() => {

        penguinScene.style.opacity =
            "0";

        penguinScene.style.transform =
            "translateY(-80px) scale(.8)";

    }, 4200);


    /* =========================
       SHOW LETTER
    ========================= */

    setTimeout(() => {

        loveLetter.classList.add(
            "show"
        );

    }, 4700);

}
/* =========================
   MEMORY VIDEO PREVIEWS
========================= */

const previewVideos =
    document.querySelectorAll(".memory-card video");

const videoObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                const video =
                    entry.target;

                if (entry.isIntersecting) {

                    video.muted = true;
                    video.loop = true;
                    video.playsInline = true;

                    video.play().catch(() => {});

                } else {

                    video.pause();

                }

            });

        },
        {
            threshold: 0.25
        }
    );


previewVideos.forEach((video) => {

    video.muted = true;
    video.loop = true;
    video.playsInline = true;

    videoObserver.observe(video);

});

/* =========================
   CLOSE LETTER
========================= */

closeLetterButton.addEventListener(
    "click",
    () => {

        /* Hide close button */

        closeLetterButton.style.opacity = "0";
        closeLetterButton.style.pointerEvents = "none";


        /* Hide the original penguin message */

        penguinText.style.display = "none";


        /* Fold the letter */

        loveLetter.classList.add(
            "folding"
        );


        /* Bring penguin back */

        setTimeout(() => {

            penguinScene.style.opacity = "1";

            penguinScene.style.transform =
                "translateY(0) scale(1)";

            penguinScene.classList.add(
                "show"
            );

        }, 900);


        /* Open backpack */

        setTimeout(() => {

            penguinScene.classList.add(
                "open-backpack"
            );

        }, 1800);


        /* Put letter inside */

        setTimeout(() => {

            penguinScene.classList.remove(
                "open-backpack"
            );

        }, 3200);


        /* Show final message */

        setTimeout(() => {

            penguinFinalText.classList.add(
                "show"
            );

        }, 3800);

    }
);