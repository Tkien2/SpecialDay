const message = document.getElementById("message")
const reply1 = document.getElementById("reply1")
const reply2 = document.getElementById("reply2")
let isRep1Clicked = false
let isRep2Clicked = false
reply1.addEventListener("click", clickRep1)
reply2.addEventListener("click", clickRep2)
function displayMessage(mess, ms){
    message.classList.remove("appearAnimation")
    setTimeout(function(){
        message.classList.add("appearAnimation")
        message.innerHTML = mess
    }, ms)
}
function displayRep1(rep, ms){
    reply1.classList.remove("appearAnimation")
    setTimeout(function(){
        reply1.classList.add("appearAnimation")
        reply1.innerHTML = rep
    }, ms)
}
function displayRep2(rep, ms){
    reply2.classList.remove("appearAnimation")
    setTimeout(function(){
        reply2.classList.add("appearAnimation")
        reply2.innerHTML = rep
    }, ms)
}
function displayMessAndRep(mess, rep1, rep2, Mms, Rms){
    reply1.innerHTML = ""; reply2.innerHTML = ""
    displayMessage(mess, Mms)
    displayRep1(rep1, Rms)
    displayRep2(rep2, Rms)
}
function clickRep1(){
    isRep1Clicked = true
    isRep2Clicked = false
    StoryBeginning()
}
function clickRep2(){
    isRep2Clicked = true
    isRep1Clicked = false
    StoryBeginning()
}
const timeReply = 1000
displayMessAndRep("Ohhh... Xin chào", "Xin chào", "Chào con khỉ", 1000, timeReply)

class Scence{
    constructor(mess, rep1, rep2, Rms){
        this.mess = mess
        this.rep1 = rep1
        this.rep2 =rep2 
        this.Rms = Rms
        this.isAvailable = true
    }
    createScence(){
        displayMessAndRep(this.mess, this.rep1, this.rep2, 0, this.Rms)
        isRep1Clicked = false
        isRep2Clicked = false
        this.isAvailable = false
    }
}
let sTime = new Scence("Nay là ngày mấy vậy?", "20/10", "Xem lịch đi", timeReply)
let sSmileyFace = new Scence("🙃", "=))))", "Đùa tí :)", timeReply)
let sNoProblem = new Scence("Oke, không sao", "=)))", "hehe", timeReply)
let sReadyForSurprised = new Scence("Oh... vậy đợi tui tí", "?", "Oke", timeReply)
let sHehe = new Scence("Hehe...", "", "", 1000)
let storyStatus = true
function StoryBeginning(){
    if(storyStatus){
        if(isRep1Clicked){
            askTime()
        }
        if(isRep2Clicked){
            smileyFace()
        }
    }
}
function askTime(){
    if(sTime.isAvailable){ //ask
        sTime.createScence()
    }
    else if(isRep1Clicked){ //reply
        readyForSurprised()
    }
    else if(sSmileyFace.isAvailable){
        smileyFace()
    }
    else{
        console.log("ready")
        readyForSurprised()
    }
}
function smileyFace(){
    if(sSmileyFace.isAvailable){
        sSmileyFace.createScence()
    }
    else if(sNoProblem.isAvailable){
        notAProblem()
    }
    else{
        readyForSurprised()
    }
}
function notAProblem(){
    if(sNoProblem.isAvailable){
        sNoProblem.createScence()
    }
    else if(sTime.isAvailable){
        askTime()
    }
}
function readyForSurprised(){
    if(sReadyForSurprised.isAvailable){
        sReadyForSurprised.createScence()
    }
    else{
        Surprise()
    }
}
function Surprise(){
    setTimeout(darkMode(), 1000);
}
function darkMode(){
    const bg = document.getElementById("body");
    bg.classList.add("turnDarkAnimation")
    const darkList = document.querySelectorAll(".dark");
    for (let i = 0; i < darkList.length; i++) {
        darkList[i].classList.replace("dark", "white")
    }
    setTimeout(()=>bg.style.backgroundColor = "rgb(22, 22, 22)", 1000)
    setTimeout(function(){
        sHehe.createScence()
    }, 2500)
    setTimeout(function(){
        const visibleList = document.querySelectorAll(".visible");
        for (let i = 0; i < visibleList.length; i++) {
            visibleList[i].classList.replace("visible", "invisible")
        }
        happy(1000)
            .then(()=>{
                displaySpecMess("Bạn", pink)
                return happy(500)
            })
            .then(()=>{
                displaySpecMess("Rất", pink)
                return happy(500)
            })
            .then(()=>{
                displaySpecMess("Đặc", red)
                return happy(500)
            })
            .then(()=>{
                displaySpecMess("Biệt", red)
                return happy(3000)
            })
            .then(()=>{
                displaySpecMess("20/10 vui vẻ! <br> -Tkien2", "rgb(191, 88, 88)")
                document.getElementById("body").style.backgroundColor = "rgb(255, 245, 249)"
                return happy(1000)
            })
    }, 5000)
}
const pink = "rgb(255, 194, 207)"
const red = "rgb(249, 132, 132)"
function happy(ms){
    return new Promise(resolve => setTimeout(resolve, ms))
}
function displaySpecMess(mess, color){
    document.getElementById("special").remove()
    const happy = document.createElement("h1")
    happy.setAttribute("id", "special")
    const body = document.getElementById("body")
    body.appendChild(happy)
    happy.innerHTML = mess
    happy.style.color = color
    happy.classList.add("special")
}
function displayAvt(){
    const link = "https://scontent.fsgn8-3.fna.fbcdn.net/v/t39.30808-1/425503988_354949400767157_1808304417575999319_n.jpg?stp=dst-jpg_s480x480&_nc_cat=111&ccb=1-7&_nc_sid=0ecb9b&_nc_ohc=9dn2U6NAx_wQ7kNvgE5qNzd&_nc_zt=24&_nc_ht=scontent.fsgn8-3.fna&_nc_gid=AOBLegTCVtnGEfBNEG6vo_g&oh=00_AYAB1W3YohLCPyLgImRPtZhxqSd9YbzXqcWb3TlvdJNdFQ&oe=671A72C6"
    const img = document.createElement("img")
    img.setAttribute("src", link)
}
