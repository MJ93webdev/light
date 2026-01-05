

// NAVBAR

const navOpen = document.querySelector(".menu-btn.open")
const navClose = document.querySelector(".menu-btn.close")
const navPrimary = document.querySelector(".nav--primary")

navOpen.addEventListener("click", ()=>{
    navPrimary.setAttribute("data-visible","true")
    console.log("nav open")
})
navClose.addEventListener("click", ()=>{
    // console.log()
    console.log("nav close")

    navPrimary.setAttribute("data-visible","closing")
    navPrimary.addEventListener("animationend",()=>{
        navPrimary.setAttribute("data-visible","false")
    } , {once:true})
})

document.addEventListener("click",e =>{
    if(e.target.parentElement !== navOpen &&
       e.target !== navPrimary
    ){
        console.log("nav close")

        navPrimary.setAttribute("data-visible","closing")
        navPrimary.addEventListener("animationend",()=>{
            navPrimary.setAttribute("data-visible","false")
        } , {once:true})
    }

})

// TESTIMONIALS

if(window.innerWidth < 800){
const testimonialsCards = document.querySelectorAll(".testimonials-card");
const intervalTime = 2400

let currentCard = 0;
const changeCard = ()=>{
    if(currentCard === testimonialsCards.length - 1){
        testimonialsCards[currentCard].removeAttribute("data-visible");
        testimonialsCards[0].setAttribute("data-visible","");
        currentCard = 0;
    }else{
        testimonialsCards[currentCard].removeAttribute("data-visible");
        testimonialsCards[currentCard].nextElementSibling.setAttribute("data-visible","");
        currentCard ++
    }
}

setInterval(changeCard, intervalTime);

}