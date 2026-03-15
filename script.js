var typed = new Typed(".typing", {
strings: [
"Full Stack Developer",
"AI Enthusiast",
"Software Engineering Intern",
"Problem Solver"
],
typeSpeed:70,
backSpeed:50,
loop:true
});

document.querySelectorAll('nav a').forEach(anchor => {

anchor.addEventListener('click', function(e){

e.preventDefault()

document.querySelector(this.getAttribute('href')).scrollIntoView({
behavior:'smooth'
})

})

})