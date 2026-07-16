// =======================================
// RUBY GALAXY LETTER
// script.js
// =======================================

const intro = document.getElementById("intro");
const typedText = document.getElementById("typedText");
const startBtn = document.getElementById("startBtn");
const hearts = document.getElementById("hearts");
const car = document.getElementById("car");
const music = document.getElementById("music");

const message = `Dear Ruby ❤️,

This message comes to you from somewhere among the stars...

After many engineering calculations,
careful observations,
and a few cups of coffee ☕,

I have reached one very important conclusion.

🚗 Please bring back my RAV4.

According to my calculations,
doing so will increase happiness
by exactly 1000%.

As an engineer,
I'm sure you'll agree that every problem
deserves a brilliant solution...

...and this one is surprisingly simple. 😄

The galaxy has already approved this mission.

⭐ Mission Status: READY

If you bring back the RAV4...

✨ Good things are coming your way.
❤️ Happiness levels will increase.
🌌 The universe will be very pleased.

Thank you for always working so hard,
for inspiring everyone around you,
and for being the amazing person you are.

Love,

Your favourite child ❤️`;

let index = 0;
let started = false;

/* -----------------------
   Intro
----------------------- */

window.onload = () => {

    setTimeout(() => {

        intro.style.opacity = "0";

        setTimeout(() => {

            intro.style.display = "none";

        }, 1500);

    }, 4500);

};

/* -----------------------
   Reveal Button
----------------------- */

startBtn.addEventListener("click", () => {

    if (started) return;

    started = true;

    startBtn.style.display = "none";

    try{
        music.volume = 0.4;
        music.play();
    }catch(e){}

    typeMessage();

});

/* -----------------------
   Typewriter
----------------------- */

function typeMessage(){

    if(index < message.length){

        typedText.innerHTML += message.charAt(index);

        if(message.substring(index, index + 18).includes("RAV4")){

            driveCar();

        }

        index++;

        setTimeout(typeMessage,28);

    }

}

/* -----------------------
   Hearts
----------------------- */

setInterval(createHeart,1200);

function createHeart(){

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤️";

    heart.style.left = Math.random()*100 + "%";

    heart.style.animationDuration =
        (8 + Math.random()*6) + "s";

    hearts.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },14000);

}

/* -----------------------
   Car
----------------------- */

function driveCar(){

    car.animate(

        [

            { left:"-80px" },

            { left:"110%" }

        ],

        {

            duration:7000,

            easing:"linear"

        }

    );

}

/* -----------------------
   Sparkles
----------------------- */

function sparkle(){

    const star = document.createElement("div");

    star.innerHTML = "✨";

    star.style.position="fixed";
    star.style.left=Math.random()*100+"%";
    star.style.top=Math.random()*100+"%";
    star.style.fontSize=(12+Math.random()*18)+"px";
    star.style.opacity="1";
    star.style.pointerEvents="none";

    document.body.appendChild(star);

    star.animate(

        [

            {opacity:1,transform:"scale(.5)"},

            {opacity:0,transform:"scale(2)"}

        ],

        {

            duration:1800

        }

    );

    setTimeout(()=>{

        star.remove();

    },1800);

}

setInterval(sparkle,600);