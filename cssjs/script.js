
let homeScore = 0
let guestScore = 0

function homepoints1(){
   homeScore += 1
document.getElementById("home-score").textContent = homeScore
 
}

function homepoints2(){

   homeScore += 2
   document.getElementById("home-score").textContent = homeScore
}

function homepoints3(){
   homeScore += 3
 
   document.getElementById("home-score").textContent = homeScore
}

// for guestpoints

function guestpoints1(){
   guestScore += 1
document.getElementById("guest-score").textContent = guestScore
 
}

function guestpoints2(){

   guestScore += 2
   document.getElementById("guest-score").textContent = guestScore
}

function guestpoints3(){
   guestScore += 3
 
   document.getElementById("guest-score").textContent = guestScore
}


function resethome(){
    homeScore = 0
    document.getElementById("home-score").textContent = homeScore
}

function resetguest(){
    guestScore = 0
    document.getElementById("guest-score").textContent = guestScore
}
