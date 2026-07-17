function openLove(){

document.querySelector(".lockscreen").innerHTML = `

<div class="card">

<h2>
Hi Bub ❤️
</h2>

<p>
I made this little surprise just for you.
</p>

<p>
Thank you for being my favorite person.
</p>

<h1>
Sweet Pea 💕
</h1>

<button onclick="nextPage()">
Continue ❤️
</button>

</div>

`;

}



function nextPage(){

document.querySelector(".card").innerHTML = `

<h2>
May 10, 2026 ❤️
</h2>

<p>
The day our story started.
</p>

<h1>
Bub & Sweet Pea 💕
</h1>

<p>
I can't wait to make more memories with you.
</p>

<button onclick="letterPage()">
Open Letter 💌
</button>

`;

}




function letterPage(){

document.querySelector(".card").innerHTML = `

<h2>
Dear Bub ❤️
</h2>

<p id="letter"></p>


<button onclick="timerPage()">
See Us ❤️
</button>

`;


let message =
"I wanted to make something special for you. ❤️ Thank you for making me smile, being there for me, and being my favorite person. I am so lucky to have you.";


let i = 0;


function typing(){

if(i < message.length){

document.getElementById("letter").innerHTML += message.charAt(i);

i++;

setTimeout(typing,50);

}

}


typing();

}





function timerPage(){

document.querySelector(".card").innerHTML = `

<h2>
Bub ❤️ Sweet Pea
</h2>


<p>
Together since May 10, 2026
</p>


<h1 id="timer"></h1>


<button onclick="finalPage()">
Next ❤️
</button>

`;

updateTimer();

}





function updateTimer(){

let timer=document.getElementById("timer");


if(!timer){
return;
}


let start=new Date("2026-05-10T00:00:00");

let now=new Date();


let difference=now-start;


let days=Math.floor(
difference/(1000*60*60*24)
);


let hours=Math.floor(
(difference/(1000*60*60))%24
);


let minutes=Math.floor(
(difference/(1000*60))%60
);


let seconds=Math.floor(
(difference/1000)%60
);



timer.innerHTML =
days+" Days ❤️<br>"+
hours+" Hours<br>"+
minutes+" Minutes<br>"+
seconds+" Seconds";


setTimeout(updateTimer,1000);

}





function finalPage(){

document.querySelector(".card").innerHTML = `

<h2>
❤️
</h2>


<h1>
I Love You Bub
</h1>


<p>
Thank you for being mine.
</p>


<p>
I would choose you over and over again.
</p>


<h2>
Forever,
<br>
Sweet Pea 💕
</h2>


<button onclick="surprisePage()">
Tap for a surprise 💗
</button>

`;

}





function surprisePage(){

document.querySelector(".card").innerHTML = `

<h2>
💌 A Secret Message For Bub 💌
</h2>


<p id="secret"></p>


<button id="memoryButton" style="display:none;" onclick="memoryPage()">
Open Our Memories 📸
</button>

`;


let message =
"Every day with you is my favorite. ❤️ Thank you for loving me, making me laugh, and being my person. I can't wait for all the memories we still have to make together.";


let i = 0;


function typeSecret(){

if(i < message.length){

document.getElementById("secret").innerHTML += message.charAt(i);

i++;

setTimeout(typeSecret,50);

}

else{

document.getElementById("memoryButton").style.display="inline-block";

}

}


typeSecret();

}





function memoryPage(){

document.querySelector(".card").innerHTML = `

<h1>
Our Memories 📸❤️
</h1>


<div class="photos">


<div class="photo">

<img src="https://i.ibb.co/pB76tzK2/IMG-3984.avif">

<p>
Our first memory ❤️
</p>

</div>



<div class="photo">

<img src="https://i.ibb.co/xRPf5st/IMG-0483.avif">

<p>
My favorite person 💕
</p>

</div>



<div class="photo">

<img src="https://i.ibb.co/yFV5Nw8Q/IMG-4180.avif">

<p>
Forever us 🥹
</p>

</div>


</div>


<button onclick="songPage()">
Our Song 🎵
</button>


`;

}





function songPage(){

document.querySelector(".card").innerHTML = `

<h1>
Our Song 🎵❤️
</h1>


<p>
A song that reminds me of us 💕
</p>


<a href="https://open.spotify.com/track/0qtK3XwbuG153dmwB8iepL?si=LAwaPcDfSV6Ewpo2udo8xQ&utm_source=copy-linksi=gxBZ4dyoT8We97_jDAvZLw&utm_source=copy-link" target="_blank">

<button>
🎧 Open on Spotify
</button>

</a>


<p>
Bub + Sweet Pea forever ❤️
</p>


<button onclick="endingPage()">
Continue 💕
</button>

`;

}











function endingPage(){

document.querySelector(".card").innerHTML = `

<h1>
I Love You Bub ❤️
</h1>


<p>
From May 10, 2026 and forever 💕
</p>


<h2>
Sweet Pea ❤️
</h2>


<p>
You are my favorite person.
</p>

`;

}





function createHeart(){

let heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";


heart.style.left =
Math.random()*100+"vw";


heart.style.fontSize =
Math.random()*20+20+"px";


document.querySelector(".hearts").appendChild(heart);


setTimeout(()=>{

heart.remove();

},6000);

}





function createSparkle(){

let sparkle=document.createElement("div");

sparkle.className="sparkle";


sparkle.style.left =
Math.random()*100+"vw";


sparkle.style.bottom="0px";


document.querySelector(".sparkles").appendChild(sparkle);


setTimeout(()=>{

sparkle.remove();

},4000);

}





setInterval(createHeart,500);

setInterval(createSparkle,300);