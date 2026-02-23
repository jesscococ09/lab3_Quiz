document.querySelector("button").addEventListener("click", gradeQuiz);

const jsConfetti = new JSConfetti();
const checkImg = "https://static.vecteezy.com/system/resources/previews/023/527/502/original/green-check-mark-icon-symbol-logo-tick-symbol-green-color-transparent-design-free-png.png";
const xImg = "https://static.vecteezy.com/system/resources/previews/022/221/425/non_2x/grunge-style-red-wrong-mark-free-png.png";
const midImg = "https://www.pinclipart.com/picdir/big/16-161607_orange-checkmark-clipart-check-mark-clip-art-tick.png";

shuffleQ1Choices();
shuffleQ3Choices();

let totalTaken = Number(localStorage.getItem("quizAttempts")) || 0;
document.querySelector("#attemptsNum").textContent = `Attemps: ${totalTaken}`;

function shuffleQ1Choices() {
    let q1Choices = ["font-color", "color", "text-color", "fontColor", "Colour"];

    q1Choices = _.shuffle(q1Choices);

    for (choice of q1Choices) {
        let radioElement = document.createElement("input");
        radioElement.type = "radio";
        radioElement.name = "q1";
        radioElement.value = choice;

        let labelElement = document.createElement("label");
        labelElement.textContent = choice;
        labelElement.prepend(radioElement);

        document.querySelector("#q1").append(labelElement);
    }
}
function shuffleQ3Choices() {
    let select = document.querySelector("#q3Select");
    let q3Choices = ["flexbox", "column", "inline", "block"];
    q3Choices = _.shuffle(q3Choices);
    select.innerHTML = "";
    for (choice of q3Choices) {
        let option = document.createElement("option");
        option.value = choice;
        option.textContent = choice;
        select.append(option);
    }
}

function gradeQuiz() {
    let totalTaken = Number(localStorage.getItem("quizAttempts")) || 0;
    totalTaken++;
    localStorage.setItem("quizAttempts", totalTaken);

    let score = 0;

    let q1Answer = "color";
    let q2Answer = "font-size";
    let q3Answer = "flexbox";
    let q4Answer = 50;

    let q1 = document.querySelector("input[name=q1]:checked");
    let q2 = document.querySelector("#q2");
    let q3 = document.querySelector("select");
    let q4 = document.querySelector("#q4");

    let q5a = document.querySelector("#q5a");
    let q5b = document.querySelector("#q5b");
    let q5c = document.querySelector("#q5c");
    let q5d = document.querySelector("#q5d");

    let q1Output = document.querySelector("#q1Output");
    let q2Output = document.querySelector("#q2Output");
    let q3Output = document.querySelector("#q3Output");
    let q4Output = document.querySelector("#q4Output");
    let q5Output = document.querySelector("#q5Output");

    if (q1 && q1.value == q1Answer) {
        q1Output.innerHTML = `<img src="${checkImg}" width="20"> Correct!`;;
        q1Output.style.color = "green";
        score += 20;
    } else {
        q1Output.innerHTML = `<img src="${xImg}" width="20"> Incorrect!`;
        q1Output.style.color = "red";
    }

    if (q2.value == q2Answer) {
        q2Output.innerHTML = `<img src="${checkImg}" width="20"> Correct!`;;
        q2Output.style.color = "green";
        score += 20;
    } else {
        q2Output.innerHTML = `<img src="${xImg}" width="20"> Incorrect!`;
        q2Output.style.color = "red";
    }

    if (q3.value == q3Answer) {
        q3Output.innerHTML = `<img src="${checkImg}" width="20"> Correct!`;
        q3Output.style.color = "green";
        score += 20;
    } else {
        q3Output.innerHTML = `<img src="${xImg}" width="20"> Incorrect!`;
        q3Output.style.color = "red";
    }

    if (Number(q4.value) === q4Answer) {
        q4Output.innerHTML = `<img src="${checkImg}" width="20"> Correct!`;
        q4Output.style.color = "green";
        score += 20;
    } else {
        q4Output.innerHTML = `<img src="${xImg}" width="20"> Incorrect!`;
        q4Output.style.color = "red";
    }

    let q5score = 0;

    if (q5a.checked) q5score += 10;
    if (q5b.checked) q5score += 10;

    if ((q5c.checked || q5d.checked) && !q5a.checked && !q5b.checked) {
        q5Output.innerHTML = `<img class="icon" src="${xImg}" width="20"> Incorrect!`;
        q5Output.style.color = "red";
    }
    else if (q5score === 20 && !q5c.checked && !q5d.checked) {
        q5Output.innerHTML = `<img class="icon" src="${checkImg}" width="20"> Correct!`;
        q5Output.style.color = "green";
    }
    else if ((q5score > 0) && (q5c.checked || q5d.checked)) {
        q5Output.innerHTML = `<img class="icon" src="${midImg}" width="20"> Partially Correct!`;
        q5Output.style.color = "orange";
    }
    else if (q5score === 10) {
        q5Output.innerHTML = `<img class="icon" src="${midImg}" width="20"> Partially Correct!`;
        q5Output.style.color = "orange";
    }
    else {
        q5Output.innerHTML = `<img class="icon" src="${xImg}" width="20"> Incorrect!`;
        q5Output.style.color = "red";
    }
    score += q5score;

    document.querySelector("#scoreNum").textContent = `Your total score is: ${score}`;
    document.querySelector("#attemptsNum").textContent = `Attemps: ${totalTaken}`;

    let congrats = document.querySelector("#congrastsMsg");
    if (score > 80) {
        congrats.textContent = "Congradualtions! You Passed!";
        congrats.style.color = "green";
        jsConfetti.addConfetti({
            confettiColors: [
                '#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#9400d3',
            ],
        });
    } else {
        congrats.textContent = "";
    }
}