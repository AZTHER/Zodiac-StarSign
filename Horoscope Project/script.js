const openButtons = document.querySelectorAll(".openBtn");
const closeButtons = document.querySelectorAll(".close-btn");
const overlays = document.querySelectorAll(".popup-overlay");

/*For opening the popup*/
openButtons.forEach(btn =>{
    btn.addEventListener("click",() =>{
        const target = btn.getAttribute("data-target");
        document.getElementById(target).style.display = "flex";
    });
});
/*Closing button*/

closeButtons.forEach(btn => {
    btn.addEventListener("click", () => {
    btn.closest(".popup-overlay").style.display = "none";
  });
});
/*Closing by clicking outside of the popup*/
overlays.forEach(overlay =>{
    overlay.addEventListener("click", (e) =>{
        if(e.target === overlay){
            overlay.style.display = "none";
        }
    });
});