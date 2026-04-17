function showResult(id, message) {
    let box = document.getElementById(id);
    box.classList.remove("d-none");
    box.innerHTML = message;
}

function generateMatrix() {

    let size = parseInt(document.getElementById("matrixSize").value);
    let container = document.getElementById("matrixInputs");
    container.innerHTML = "";

    if (!size || size < 2) {
        alert("Enter valid matrix size");
        return;
    }

    for (let i = 0; i < size; i++) {

        let row = document.createElement("div");
        row.className = "d-flex mb-2";

        for (let j = 0; j < size; j++) {
            let input = document.createElement("input");
            input.type = "number";
            input.className = "form-control me-2 matrix";
            row.appendChild(input);
        }

        let rhs = document.createElement("input");
        rhs.type = "number";
        rhs.className = "form-control rhs";
        row.appendChild(rhs);

        container.appendChild(row);
    }
}

async function solveGauss() {

    let matrix = [];
    let rhs = [];

    let rows = document.querySelectorAll("#matrixInputs .d-flex");

    rows.forEach(row => {

        let rowArray = [];
        row.querySelectorAll(".matrix").forEach(cell => {
            rowArray.push(parseFloat(cell.value));
        });

        matrix.push(rowArray);
        rhs.push(parseFloat(row.querySelector(".rhs").value));
    });

    let res = await fetch("/api/gauss/", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({matrix, rhs})
    });

    let data = await res.json();

    if (data.error) {
        showResult("gaussResult", data.error);
    } else {
        showResult("gaussResult", "Solution: " + data.solution);
    }
}

async function solveSimpson() {

    let res = await fetch("/api/simpson/", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            function: document.getElementById("simFunc").value,
            a: document.getElementById("a").value,
            b: document.getElementById("b").value,
            n: document.getElementById("n").value
        })
    });

    let data = await res.json();

    if (data.error)
        showResult("simpsonResult", data.error);
    else
        showResult("simpsonResult", "Result: " + data.result);
}

async function solveEuler() {

    let res = await fetch("/api/euler/", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            function: document.getElementById("eulerFunc").value,
            x0: document.getElementById("x0").value,
            y0: document.getElementById("y0").value,
            h: document.getElementById("h").value,
            xn: document.getElementById("xn").value
        })
    });

    let data = await res.json();

    if (data.error) {
        showResult("eulerResult", data.error);
        return;
    }

    showResult("eulerResult", "Final Result: " + data.result);

    let stepsDiv = document.getElementById("eulerStepsOutput");
    stepsDiv.innerHTML = "<h5>Steps:</h5>";

    data.steps.forEach(step => {
        stepsDiv.innerHTML += "<p>x = " + step.x + ", y = " + step.y + "</p>";
    });
}