let boxes = document.querySelectorAll(".box");
let reset_btn = document.querySelector(".reset");
let msg = document.querySelector(".msg");
let msgcont = document.querySelector(".msgContainer");
let newGamebtn = document.querySelector(".newGame");

let turnO = true;
let count = 0;
let winnerfound = false;
const win = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [2,4,6],
    [0,4,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
];
const resetGame = () =>{
    turnO = true;
    count = 0;
    enableBoxes();
    winnerfound = false;
    msgcont.classList.add("hide");
};
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if(turnO){
            box.innerText = 'O';
            turnO = false;
            count++;
        }else{
            box.innerText = 'X';
            turnO = true;
            count++;
        }

        box.disabled = true;
        checkWinner();
        if(count==9&&!winnerfound){
            showDraw();
        }
    });
});
const showDraw = () => {
    msg.innerText = "Match Drawn";
    msgcont.classList.remove("hide");
    disableBoxes();
}
const disableBoxes = () =>{
    for(let box of boxes){
        box.disabled = true;
    }
};
const enableBoxes = () =>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
};
const showWinner = (winner) => {
    msg.innerText = `Congratulations to the Winner ${winner}`;
    msgcont.classList.remove("hide");
    disableBoxes();
};
const checkWinner = () =>{
    for(let pattern of win){
        let val1 = boxes[pattern[0]].innerText;
        let val2 = boxes[pattern[1]].innerText;
        let val3 = boxes[pattern[2]].innerText;
        if(val1!=""&&val2!=""&&val3!="")
        if(val1==val2 && val2==val3){
            console.log("Winner",val1);
            winnerfound = true;
            showWinner(val1);
        }
    }
};
newGamebtn.addEventListener("click",resetGame);
reset_btn.addEventListener("click",resetGame);