function toggleMenu(){
document.getElementById('nav').classList.toggle('show');
}


// Scroll reveal animation
const reveals=document.querySelectorAll('.reveal');
window.addEventListener('scroll',()=>{
reveals.forEach(r=>{
if(r.getBoundingClientRect().top < window.innerHeight-100){
r.classList.add('active');
}
});
});


// Staff login demo
function staffLogin(){
alert('Demo only. Backend not connected.');
}


// Contact form validation
function validateForm(){
const name=document.getElementById('name').value;
const email=document.getElementById('email').value;
const message=document.getElementById('message').value;
if(name===''||email===''||message===''){
alert('All fields are required');
return false;}
alert('Message sent (demo)');
return false;
}
// Global javascript
// IMAGE SLIDER
let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlide() {
  slides.forEach(s => s.classList.remove("active"));
  slides[index].classList.add("active");
  index = (index + 1) % slides.length;
}
setInterval(showSlide, 4000);

// DARK MODE TOGGLE
function toggleDark() {
  document.body.classList.toggle("dark");
}
// Hide loader after page loads
window.addEventListener("load", function() {
  const loader = document.getElementById("loader");
  loader.style.opacity = "0";
  setTimeout(() => {
    loader.style.display = "none";
  }, 500);
});
// Mobile nav toggle
document.getElementById("menuToggle").addEventListener("click", function() {
  document.getElementById("navLinks").classList.toggle("active");
});