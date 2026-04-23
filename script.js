


const images = [
  "./assets/rdf.jpg"
]

const photo = document.querySelector('#photos')

photo.addEventListener("click", function () {
  
  const overlay = document.createElement('div');
  overlay.className = "overlay";
  
  const modal = document.createElement('div');
  modal.className = "modal";
  modal.innerHTML = ``;
  
  overlay.appendChild(modal);
  document.body.appendChild(overlay);

 overlay.addEventListener("click", function() {
  overlay.remove()
 
 })
})



