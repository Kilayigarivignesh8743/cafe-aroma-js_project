// ORDER BUTTON ALERT
document.querySelectorAll(".order-btn").forEach(btn=>{
btn.addEventListener("click", ()=>{
// alert("✅ Thank you for ordering from Cafe Aroma!");
document.getElementById("orderModal").style.display="flex";
});
});

// ACTIVE NAV LINK ON SCROLL
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", ()=>{
let current = "";

sections.forEach(section=>{
const sectionTop = section.offsetTop - 120;
if(pageYOffset >= sectionTop){
current = section.getAttribute("id");
}
});

navLinks.forEach(link=>{
link.classList.remove("active");
if(link.getAttribute("href") === "#" + current){
link.classList.add("active");
}
});
});

// CONTACT FORM
document.getElementById("contactForm").addEventListener("submit", function(e){
e.preventDefault();
alert("📩 Message Sent Successfully!");
this.reset();
});

// BACK TO TOP BUTTON
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", ()=>{
if(window.scrollY > 300){
topBtn.style.display="block";
}else{
topBtn.style.display="none";
}
});

topBtn.addEventListener("click", ()=>{
window.scrollTo({top:0, behavior:"smooth"});
});



const galleryImages = document.querySelectorAll(".gallery img");
const popup = document.getElementById("imagePopup");
const popupImg = document.getElementById("popupImg");
const closePopup = document.getElementById("closePopup");

galleryImages.forEach(img=>{
img.addEventListener("click",()=>{
popup.style.display="flex";
popupImg.src = img.src;
});
});

closePopup.addEventListener("click",()=>{
popup.style.display="none";
});

function closeOrder(){
document.getElementById("orderModal").style.display="none";
}

document.getElementById("closeModal").onclick = closeOrder;

