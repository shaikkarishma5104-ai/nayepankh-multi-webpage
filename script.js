document
.getElementById("contactForm")
.addEventListener("submit", function(e){

e.preventDefault();

alert(
"Thank you for contacting NayePankh Foundation!"
);

this.reset();

});