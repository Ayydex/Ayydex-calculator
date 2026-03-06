
const mainScreen = document.querySelector(".main-screen");
const quadScreen = document.querySelector(".quad_screen");
const quadButton = document.querySelector(".quad");
const numberButtons = document.querySelectorAll(".number");
const quadinputs = document.querySelectorAll(".quad_screen input");
const signButtons = document.querySelectorAll(".sign")
const delButton = document.querySelector(".del");
const clearButton = document.querySelector(".clear");
const activeQuadInput = document.querySelector(".active-quad-screen");
const solveButton = document.querySelector(".equal");

quadButton.addEventListener("click", () => {
  if (quadScreen.style.display === "none") {
    quadScreen.style.display = "";
    mainScreen.style.display = "none";
  } else {
    quadScreen.style.display = "none";
    mainScreen.style.display = "";
  }
});

numberButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (quadScreen.style.display === "") {
        document.querySelector(".active_quad").value += button.textContent;
    }else {
        mainScreen.value += button.textContent;
    }
  });
});


signButtons.forEach((button) => {
    button.addEventListener("click", () => {
        if (quadScreen.style.display === "") {
            if (button.textContent === "+" || button.textContent === "-") {
                document.querySelector(".active_quad").value += " " + button.textContent + " ";
            }
            return;
        }else {
            mainScreen.value += " " + button.textContent + " ";
        }
    })
})


delButton.addEventListener("click", () => {
    mainScreen.value = mainScreen.value.trim().slice(0, -1);
})

clearButton.addEventListener("click", () => {
    mainScreen.value = "";
    quadinputs.forEach(input => input.value = "");
})


activeQuadInput.addEventListener("click", () => {
    if (quadScreen.style.display != "none") {
        for (let i = 0; i < quadinputs.length; i++) {
            if (i == 0 && quadinputs[i].classList.contains("active_quad")) {
                quadinputs[i].classList.remove("active_quad");
                quadinputs[1].classList.add("active_quad");
                activeQuadInput.innerHTML = "c";
                break;
            }else if (i == 1 && quadinputs[i].classList.contains("active_quad")) {
                quadinputs[i].classList.remove("active_quad");
                quadinputs[2].classList.add("active_quad");
                activeQuadInput.innerHTML = "a";
                break;
            }else if (i == 2 && quadinputs[i].classList.contains("active_quad")) {
                quadinputs[i].classList.remove("active_quad");
                quadinputs[0].classList.add("active_quad");
                activeQuadInput.innerHTML = "b";
                break;
            }
    
        }
    }
})


function solveQuad (a, b, c) {
    const discriminant = b**2 - 4*a*c;
    if (discriminant > 0) {
        const root1 = (-b + Math.sqrt(discriminant)) / (2*a);
        const root2 = (-b - Math.sqrt(discriminant)) / (2*a);
        return `Roots: ${root1} and ${root2}`;
    } else if (discriminant === 0) {
        const root = -b / (2*a);
        return `Root: ${root}`;
    } else {
        return "No real roots";
    }
}


function getQuadValues() {
    const a = Number(document.querySelector(".quad_screen input:nth-child(1)").value.split(" ").join(""));
    const b = Number(document.querySelector(".quad_screen input:nth-child(2)").value.split(" ").join(""));
    const c = Number(document.querySelector(".quad_screen input:nth-child(3)").value.split(" ").join(""));
    return {a, b, c};
}


solveButton.addEventListener("click", () => {
    if (quadScreen.style.display != "none") {
        const {a, b, c} = getQuadValues();
        const result = solveQuad(a, b, c);
        mainScreen.value = result;
        quadScreen.style.display = "none";
        mainScreen.style.display = "";
    }else {
        try {
            const equation = mainScreen.value.split("").map(char => char == "×"? "*": char == "÷"? "/": char).join("");
            const result = eval(equation);
            mainScreen.value = result;
        } catch (error) {
            mainScreen.value = error.name;
        }
    }
})