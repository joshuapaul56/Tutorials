
const question = document.getElementById("question");
const description = document.getElementById("description");
const interaction = document.getElementById("interaction");
const eyebrow = document.getElementById("eyebrow");
const chapter = document.getElementById("chapter");

let visitorMemory = "";

// STEP 1 — BEGIN

function beginConversation() {

    eyebrow.textContent = "01 — THE RECALL";
    question.textContent = "WHO DO YOU REMEMBER?";
    description.textContent = "Think carefully. Someone you thought you had forgotten.";

    interaction.innerHTML = `
        <input
            type="text"
            id="memory-input"
            placeholder="I remember..."
            autocomplete="off"
        >

        <button id="continue-btn">CONTINUE ↗</button>
    `;

    chapter.textContent = "01 — REMEMBERING";

    document.getElementById("continue-btn")
        .addEventListener("click", saveMemory);

    document.getElementById("memory-input")
        .addEventListener("keydown", function(event) {
            if (event.key === "Enter") saveMemory();
        });
}

// STEP 2 — SAVE MEMORY

function saveMemory() {

    const input = document.getElementById("memory-input");

    visitorMemory = input.value.trim();

    if (!visitorMemory) {
        input.placeholder = "You must remember someone...";
        return;
    }

    revealFirstFragment();
}

// STEP 3 — FIRST POEM FRAGMENT

function revealFirstFragment() {

    eyebrow.textContent = "02 — THE IMPRINT";

    question.textContent = "Some things never leave.";

    description.textContent =
        "Even when someone is gone, something of them remains.";

    interaction.innerHTML = `
        <div class="poem-fragment">
            you have left an imprint of your heart inside me,
        </div>

        <button id="next-btn">CONTINUE ↗</button>
    `;

    chapter.textContent = "02 — THE IMPRINT";

    document.getElementById("next-btn")
        .addEventListener("click", nextChapter);
}

// STEP 4 — THE ECHO

function nextChapter() {

    eyebrow.textContent = "03 — THE ECHO";

    question.textContent = "Can you still hear them?";

    description.textContent =
        "Their voice. Their laughter. The little things you cannot explain.";

    interaction.innerHTML = `
        <input
            type="text"
            id="echo-input"
            placeholder="I remember their..."
            autocomplete="off"
        >

        <button id="echo-btn">CONTINUE ↗</button>
    `;

    chapter.textContent = "03 — THE ECHO";

    document.getElementById("echo-btn")
        .addEventListener("click", revealSecondFragment);

    document.getElementById("echo-input")
        .addEventListener("keydown", function(event) {
            if (event.key === "Enter") revealSecondFragment();
        });
}

// STEP 5 — SECOND POEM FRAGMENT

function revealSecondFragment() {

    const echo = document.getElementById("echo-input").value.trim();

    if (!echo) {
        document.getElementById("echo-input").placeholder =
            "Listen closely...";
        return;
    }

    eyebrow.textContent = "04 — THE PRESENCE";

    question.textContent = "Do you feel them?";

    description.textContent =
        "Some memories become so familiar that they almost feel alive.";

    interaction.innerHTML = `
        <div class="poem-fragment">
            The longing for your voice,<br>
            rings like the soothing,<br>
            ambience of the ocean.
        </div>

        <button id="next-fragment-btn">CONTINUE ↗</button>
    `;

    chapter.textContent = "04 — THE PRESENCE";

    document.getElementById("next-fragment-btn")
        .addEventListener("click", revealThirdFragment);
}

// STEP 6 — THE LONGING

function revealThirdFragment() {

    eyebrow.textContent = "05 — THE LONGING";

    question.textContent = "Why can't you let go?";

    description.textContent =
        "Perhaps some people leave a part of themselves behind.";

    interaction.innerHTML = `
        <div class="poem-fragment">
            Your existence have left a craving in me<br>
            That can not be satisfied.
        </div>

        <button id="ending-btn">CONTINUE ↗</button>
    `;

    chapter.textContent = "05 — THE LONGING";

    document.getElementById("ending-btn")
        .addEventListener("click", showEnding);
}

// STEP 7 — THE RELEASE

function showEnding() {

    eyebrow.textContent = "06 — THE AFTERLIFE";

    question.textContent = "Will you ever forget?";

    description.textContent =
        "Maybe some memories were never meant to disappear.";

    interaction.innerHTML = `
        <div class="poem-fragment">
            We have battled it out, but<br>
            We shall let it rest for now for wars is filled<br>
            With innocence and blood sheds.
        </div>

        <button id="restart-btn">REMEMBER AGAIN ↗</button>
    `;

    chapter.textContent = "06 — THE RELEASE";

    document.getElementById("restart-btn")
        .addEventListener("click", restartExperience);
}

// RESTART

function restartExperience() {

    eyebrow.textContent = "A MESSAGE FROM THE UNKNOWN";
    question.textContent = "DO YOU REMEMBER?";
    description.textContent = "It remembers you.";

    interaction.innerHTML = `
        <button id="start-btn">ENTER ↗</button>
    `;

    chapter.textContent = "00 — THE BEGINNING";

    document.getElementById("start-btn")
        .addEventListener("click", beginConversation);
}

// INITIAL BUTTON

document.getElementById("start-btn")
    .addEventListener("click", beginConversation);