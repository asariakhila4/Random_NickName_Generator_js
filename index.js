const username=document.getElementById("username")
const button=document.getElementById("btn")
const res=document.getElementById("result")
const NickName=[
    "King",
    "Queen",
    "Legend",
    "RockStar",
    "Angel",
    "Champion",
    "Buddy",
    "Cutie"
]
async function generateNickName(){
    const name=username.value.trim();
    if(name=== ""){
        result.innerHTML="Please enter your name..";
        return;
    }
    const randomIndex=Math.floor(Math.random() * NickName.length);
    const nickName=NickName[randomIndex];
    res.innerHTML= name + " ,Your nickname is "+nickName;
}
button.addEventListener("click",generateNickName)
