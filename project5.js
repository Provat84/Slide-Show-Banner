const slideshowElements=document.querySelectorAll(".icon");

let countElement=0;
setInterval(()=>{
    let currentElement=document.querySelector(".current");
    currentElement.classList.remove("current");
    countElement++;
    if(countElement>=slideshowElements.length){
        slideshowElements[0].classList.add("current");
        countElement=0;
    }
    else{

    currentElement.nextElementSibling.classList.add("current");
    }
},2000);