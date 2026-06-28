// EduTech Institute JavaScript


// Contact Form Animation

const form = document.querySelector("form");


if(form){


form.addEventListener("submit",function(e){


e.preventDefault();


alert("Thank You! Your message has been sent successfully.");


form.reset();



});


}




// Smooth Page Loading Animation


window.addEventListener("load",()=>{


document.body.style.opacity="1";


});




// Mobile Menu Helper


console.log("EduTech Institute Website Loaded Successfully");
