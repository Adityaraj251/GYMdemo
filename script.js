/* =========================
   LOADER
========================= */

window.addEventListener("load", () => {

    const loader =
    document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";

        loader.style.visibility = "hidden";

    }, 1500);

});

/* =========================
   MOBILE MENU
========================= */

const menuBtn =
document.querySelector(".menu-btn");

const navLinks =
document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

/* Close Menu On Link Click */

document
.querySelectorAll(".nav-links a")
.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});

/* =========================
   STICKY NAVBAR
========================= */

window.addEventListener("scroll", () => {

    const navbar =
    document.querySelector(".navbar");

    if(window.scrollY > 100){

        navbar.style.background =
        "rgba(0,0,0,.85)";

        navbar.style.backdropFilter =
        "blur(15px)";

    }

    else{

        navbar.style.background =
        "rgba(0,0,0,.45)";

    }

});

/* =========================
   SCROLL PROGRESS BAR
========================= */

window.addEventListener("scroll", () => {

    let scrollTop =
    document.documentElement.scrollTop;

    let scrollHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

    let progress =
    (scrollTop / scrollHeight) * 100;

    document.getElementById(
    "progress-bar"
    ).style.width =
    progress + "%";

});

/* =========================
   BACK TO TOP BUTTON
========================= */

const topBtn =
document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 400){

        topBtn.style.display =
        "block";

    }

    else{

        topBtn.style.display =
        "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

/* =========================
   COUNTER ANIMATION
========================= */

const counters =
document.querySelectorAll(".counter");

const startCounter = () => {

    counters.forEach(counter => {

        const target =
        +counter.getAttribute(
        "data-target"
        );

        let count = 0;

        const speed = target / 120;

        const update = () => {

            count += speed;

            if(count < target){

                counter.innerText =
                Math.floor(count);

                requestAnimationFrame(
                update
                );

            }

            else{

                counter.innerText =
                target;

            }

        };

        update();

    });

};

let counterStarted = false;

window.addEventListener("scroll", () => {

    const stats =
    document.querySelector(".stats");

    if(!stats) return;

    const statsTop =
    stats.offsetTop - 400;

    if(
        window.scrollY > statsTop &&
        !counterStarted
    ){

        startCounter();

        counterStarted = true;

    }

});

/* =========================
   REVEAL ANIMATION
========================= */

const reveals =
document.querySelectorAll(".reveal");

function revealElements(){

    reveals.forEach(item => {

        const windowHeight =
        window.innerHeight;

        const revealTop =
        item.getBoundingClientRect().top;

        const revealPoint = 120;

        if(revealTop < windowHeight - revealPoint){

            item.classList.add("active");

        }

    });

}

window.addEventListener(
"scroll",
revealElements
);

revealElements();

/* =========================
   TESTIMONIAL SLIDER
========================= */

const testimonials =
document.querySelectorAll(
".testimonial"
);

let currentSlide = 0;

function testimonialSlider(){

    testimonials.forEach(slide => {

        slide.classList.remove(
        "active"
        );

    });

    currentSlide++;

    if(
        currentSlide >=
        testimonials.length
    ){

        currentSlide = 0;

    }

    testimonials[
    currentSlide
    ].classList.add(
    "active"
    );

}

setInterval(
testimonialSlider,
4000
);

/* =========================
   PARALLAX HERO
========================= */

window.addEventListener("scroll", () => {

    const hero =
    document.querySelector(".hero");

    let scroll =
    window.pageYOffset;

    hero.style.backgroundPositionY =
    scroll * 0.5 + "px";

});

/* =========================
   SMOOTH SECTION FADE
========================= */

const sections =
document.querySelectorAll(
"section"
);

const observer =
new IntersectionObserver(

(entries) => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.classList.add(
"fade-up"
);

}

});

},

{
threshold:0.15
}

);

sections.forEach(section => {

observer.observe(section);

});

/* =========================
   CONTACT FORM DEMO
========================= */

const form =
document.querySelector("form");

if(form){

form.addEventListener(
"submit",
function(e){

e.preventDefault();

alert(
"Thank You! We Will Contact You Soon."
);

form.reset();

});

}

/* =========================
   ACTIVE NAV LINK
========================= */

const navItems =
document.querySelectorAll(
".nav-links a"
);

window.addEventListener(
"scroll",
() => {

let current = "";

document
.querySelectorAll("section")
.forEach(section => {

const sectionTop =
section.offsetTop - 150;

if(
pageYOffset >= sectionTop
){

current =
section.getAttribute("id");

}

});

navItems.forEach(link => {

link.classList.remove(
"active"
);

if(
link.getAttribute("href") ===
"#" + current
){

link.classList.add(
"active"
);

}

});

});

/* =========================
   END OF FILE
========================= */