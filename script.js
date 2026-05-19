document.getElementById("form").addEventListener("submit", function(e){
  e.preventDefault();

  document.getElementById("msg").innerText =
  "✔ Request Submitted Successfully! We will contact you soon.";

  this.reset();
});