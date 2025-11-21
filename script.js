let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true; //playerX, playerO

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];

const disableScroll = () => {
    document.body.style.overflow = 'hidden';
}

const enableScroll = () => {
    document.body.style.overflow = '';
}

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (box.textContent === "") {
            if (turnO) {
                box.textContent = "O";
                turnO = false;
            } else {
                box.textContent = "X";
                turnO = true;
            }
            box.disabled = true;
            checkWinner();
        }
    });

    box.addEventListener("mouseover", () => {
        if (!box.disabled) {
            box.style.backgroundColor = "rgba(0, 255, 255, 0.3)";
        }
    });

    box.addEventListener("mouseout", () => {
        if (!box.disabled) {
            box.style.backgroundColor = "rgba(0, 255, 255, 0.1)";
        }
    });
});

const showWinner = (winner) => {
    msg.innerText = `Congratulations! Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
    disableScroll();
}

const checkWinner = () => {
    for (let pattern of winPatterns) {
        let pos1val = boxes[pattern[0]].textContent;
        let pos2val = boxes[pattern[1]].textContent;
        let pos3val = boxes[pattern[2]].textContent;

        if (pos1val !== "" && pos2val !== "" && pos3val !== "") {
            if (pos1val === pos2val && pos2val === pos3val) {
                showWinner(pos1val);
                return;
            }
        }
    }

    // Check for a draw
    if ([...boxes].every(box => box.textContent !== "")) {
        msg.innerText = "It's a draw!";
        msgContainer.classList.remove("hide");
        disableScroll();
    }
};

const resetGame = () => {
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
    enableScroll();
}

const disableBoxes = () => {
    boxes.forEach(box => {
        box.disabled = true;
    });
}

const enableBoxes = () => {
    boxes.forEach(box => {
        box.disabled = false;
        box.textContent = "";
        box.style.backgroundColor = "rgba(0, 255, 255, 0.1)";
    });
}

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);