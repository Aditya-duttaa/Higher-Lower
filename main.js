const button = document.querySelector(".button");
let num = Math.floor(Math.random() * 1000) + 1;
const res = document.querySelector(".output")

let mv=0;
button.addEventListener("click", function () {
    const input = document.querySelector("#inp");
    const gn = parseInt(document.querySelector("#inp").value)
    input.value = "";
    mv=mv+1;
    if(gn<1 || gn>1000 || isNaN(gn)){
        res.innerHTML="INVALID INPUT";
    }
    else if(gn>num){
        res.innerHTML=`${gn} is HIGHER`;
    }
    else if(gn<num){
        res.innerHTML=`${gn} is LOWER`;
    }
    else{
        res.innerHTML=`<h3>YOU GOT IT!!</h3><h3>YOU TOOK ${mv} MOVES</h3>`;
        document.querySelector(".again").style.display= "flex"
        mv=0;
        num=Math.floor(Math.random() * 1000) + 1;
    }
})
const pa= document.querySelector(".again");
pa.addEventListener("click", function(e){
    e.preventDefault()
    document.querySelector(".again").style.display= "none";
    res.innerHTML="";
        mv=0;
        num=Math.floor(Math.random() * 1000) + 1;
})