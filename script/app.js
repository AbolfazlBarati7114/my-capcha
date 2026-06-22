let num = Math.floor(Math.random() * 9000) + 1000;
let Rnumber = document.querySelector(".RandomNumber").innerHTML = num;
let INP1JS = document.querySelector(".inp1");
let INP2JS = document.querySelector(".inp2");
let INP3JS = document.querySelector(".inp3");
let INP4JS = document.querySelector(".inp4");
let CodeInp1 = "";


let Ands0 = String(num)[0];;
let CodeInp2 = "";
let Ands1 = String(num)[1];;
let CodeInp3 = "";
let Ands2 = String(num)[2];;
let CodeInp4 = "";
let Ands3 = String(num)[3];

INP1JS.addEventListener("input", (event) => {
    CodeInp1 = event.target.value;
    console.log(CodeInp1)
})
INP2JS.addEventListener("input", (event) => {
    CodeInp2 = event.target.value;
    console.log(CodeInp2)
})
INP3JS.addEventListener("input", (event) => {
    CodeInp3 = event.target.value;
    console.log(CodeInp3)
})
INP4JS.addEventListener("input", (event) => {
    CodeInp4 = event.target.value;
    console.log(CodeInp4)
})
let statusProgramm = document.querySelector(".enter");
let TextReasonJS = document.querySelector(".TextReason");

function TrueBoxs() {
    INP1JS.style.border = " 1px solid rgb(1, 156, 1)";
    INP2JS.style.border = " 1px solid rgb(1, 156, 1)";
    INP3JS.style.border = " 1px solid rgb(1, 156, 1)";
    INP4JS.style.border = " 1px solid rgb(1, 156, 1)";
}

function FalseBoxs() {
    INP1JS.style.border = " 1px solid rgb(228, 8, 8)";
    INP2JS.style.border = " 1px solid rgb(228, 8, 8)";
    INP3JS.style.border = " 1px solid rgb(228, 8, 8)";
    INP4JS.style.border = " 1px solid rgb(228, 8, 8)";
    statusProgramm.style.bottom = "12%";
    TextReasonJS.style.bottom = "6%";
}
let LimitedNumberJS = 3;
let nummJS = document.querySelector(".numm");
let HBJS = document.querySelector(".HiddenBox");
let BoxJS = document.querySelector(".Box")

function backText() {
    statusProgramm.style.bottom = "6%";
    TextReasonJS.style.bottom = "-16%";
}


function LimitedNumber() {
    LimitedNumberJS--;
    nummJS.innerHTML = LimitedNumberJS;
    console.log(LimitedNumberJS)
    if (LimitedNumberJS == 0) {
        LimitedNumberJS += 3;
        BoxJS.style.filter = "blur(4px)";
        HBJS.style.display = "block";
        INP1JS.blur();
        INP4JS.blur();
        setTimeout(() => {
            BoxJS.style.filter = "blur(0px)";
            HBJS.style.display = "none";
            INP1JS.style.border = " 1px solid gray";
            INP2JS.style.border = " 1px solid gray";
            INP3JS.style.border = " 1px solid gray";
            INP4JS.style.border = " 1px solid gray";
            backText();
        }, 7000);
    }
}


statusProgramm.addEventListener("click", () => {
    if (CodeInp1 == Ands0 && CodeInp2 == Ands1 && CodeInp3 == Ands2 && CodeInp4 == Ands3) {
        TrueBoxs();
        backText();
    } else {
        INP1JS.value = "";
        INP2JS.value = "";
        INP3JS.value = "";
        INP4JS.value = "";
        FalseBoxs();
        LimitedNumber();
    }
})

INP1JS.addEventListener("input", () => {
    INP2JS.focus();
})
INP2JS.addEventListener("input", () => {
    INP3JS.focus();
})
INP3JS.addEventListener("input", () => {
    INP4JS.focus();
})
INP4JS.addEventListener("input", () => {
    if (CodeInp1 == Ands0 && CodeInp2 == Ands1 && CodeInp3 == Ands2 && CodeInp4 == Ands3) {
        TrueBoxs();
        backText();
    } else {
        FalseBoxs();
        LimitedNumber();

        function valandfoc() {
            INP1JS.value = "";
            INP2JS.value = "";
            INP3JS.value = "";
            INP4JS.value = "";
            INP1JS.focus();
        }
        setTimeout(() => {
            valandfoc();
        }, 700);
    }
})