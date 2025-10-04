let gameSeq=[];
let userSeq=[];

let started=false;
let level=0;

let btns=["yellow","red","purple","green"];

let h2=document.querySelector("h2");

document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game started");
        started=true;

        levelUp();
    }
});

function gameflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    } ,250);

}

function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    } ,250);
}

function levelUp(){
    userSeq=[];
    level++;
    h2.innerText=`Level ${level}`;
    

    let randIdx=Math.floor(Math.random()*3);
    let randColor=btns[randIdx];
    let randbtn=document.querySelector(`.${randColor}`);
    // console.log(randIdx);
    // console.log(randColor);
    // gameflash(randbtn);
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameflash(randbtn);

}
function checkAns(idx){
   // console.log("curr level:",level);
   //let Idx=level-1;
   if(userSeq[idx]===gameSeq[idx]){
    if (userSeq.length==gameSeq.length){
        setTimeout(levelUp,1000);
    }
   }else{
    h2.innerHTML=`Game over! your score was <b>${level}</b> <br> Press any key to start`;
    document.querySelector("body").style.backgroundColor="red";
    setTimeout(function(){
         document.querySelector("body").style.backgroundColor="white";

    },150);
    reset();

   }
}
function btnPress(){
    //console.log(this);
   let btn=this;
   userflash(btn);

   userColor= btn.getAttribute("id");
   userSeq.push(userColor);

   checkAns(userSeq.length-1);
}
let allbtns=document.querySelectorAll(".btn");
for(btn of allbtns){
    btn.addEventListener("click",btnPress);

}
function reset(){
    started=false;
    userSeq=[];
    gameSeq=[];
    level=0;

}

