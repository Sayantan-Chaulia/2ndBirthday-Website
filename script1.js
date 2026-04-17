// 🎯 Start Surprise
function startSurprise(){

openFullscreen(); // 🔥 auto full screen

let music = document.getElementById("bgMusic");
if(music) music.play();

document.getElementById("mainContent").innerHTML = `
<h1 id="message" class="glow"></h1>
<button onclick="showGallery()">Next Surprise 🎁</button>
`;

typeMessage();
createBalloons();
startConfetti();
createHearts();
createStars();

}



// ✨ Typing Message
let text = "Happy Birthday Riya 🥳🍰🎂 I have something for you.Go to the end and check it out..";
let i = 0;

function typeMessage(){

if(i < text.length){
document.getElementById("message").innerHTML += text.charAt(i);
i++;
setTimeout(typeMessage,70);
}

}

// 🎈 Balloons
function createBalloons(){

for(let i=0;i<10;i++){

let balloon = document.createElement("div");

balloon.innerHTML = "🎈";
balloon.style.position = "absolute";
balloon.style.bottom = "-50px";
balloon.style.left = Math.random()*100 + "vw";
balloon.style.fontSize = "30px";
balloon.style.animation = "float 6s linear infinite";

document.body.appendChild(balloon);

}

}

// 🎊 Confetti
function startConfetti(){

confetti({
particleCount:200,
spread:120
});

}

// ❤️ Heart Rain
function createHearts(){

setInterval(() => {

let heart = document.createElement("div");

heart.innerHTML = "❤️";
heart.style.position = "absolute";
heart.style.top = "-20px";
heart.style.left = Math.random()*100 + "vw";
heart.style.fontSize = "20px";
heart.style.animation = "fall 5s linear";

document.body.appendChild(heart);

setTimeout(() => {
heart.remove();
},5000);

},300);

}

// 🌌 Stars
function createStars(){

for(let i=0;i<50;i++){

let star = document.createElement("div");

star.style.position="absolute";
star.style.width="2px";
star.style.height="2px";
star.style.background="white";
star.style.top=Math.random()*100+"vh";
star.style.left=Math.random()*100+"vw";

document.body.appendChild(star);

}

}

// 📸 Gallery Page
function showGallery(){

document.getElementById("mainContent").innerHTML = `

<h1 class="glow">Wish from Cute Kittys📸</h1>

<div class="gallery">
<img src="photo1.jpg">
<img src="photo2.jpg">
<img src="photo3.jpg">
</div>

<button onclick="finalSurprise()">I have a message for you</button>

`;

}

// 🎂 Final Page
function finalSurprise(){

document.getElementById("mainContent").innerHTML = `

<h1 class="glow">🎂A small message for BirthdayGirl 🥰 🎂</h1>
<h2>You are the most special person today.. 
শুভ জন্মদিন ✨  
আশা করি তোর এই বছরটা অনেক সুখ, শান্তি আর সুন্দর মুহূর্তে ভরে উঠুক। তুই সবসময় ভালো থাকিস, এটাই চাই।তোর সব স্বপ্ন একদিন ঠিক পূরণ হবে, আর পড়াশোনাটাও মন দিয়ে করিস—আমি চাই তুই অনেক বড় কিছু কর।কারণ তুই সত্যিই অনেক কিছু করার ক্ষমতা রাখিস| ঠিক আছে...?তুই সত্যিই খুব স্পেশাল…😊💞💝..From your friend সায়ন্তন🍫
<button onclick="secretMessage()">Secret Message 🔒</button>

`;

startConfetti();
fireworks();

}

// 🎆 Fireworks
function fireworks(){

setInterval(() => {

confetti({
particleCount:100,
spread:160,
origin:{
x:Math.random(),
y:Math.random()
}
});

},800);

}

// 🔒 Secret Message
function secretMessage(){

alert("You are one of the most amazing people i have ever met I don’t know if you realize how special you are, but you really make everything around you brighter.I hope this year brings you happiness, peace, and everything you secretly wish for. You truly deserve the best, always.Stay happy always!");

}

function openFullscreen(){

let elem = document.documentElement;

if (elem.requestFullscreen) {
  elem.requestFullscreen();
} 
else if (elem.webkitRequestFullscreen) { /* Safari */
  elem.webkitRequestFullscreen();
} 
else if (elem.msRequestFullscreen) { /* IE11 */
  elem.msRequestFullscreen();
}

}