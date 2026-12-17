//console.log('Hello World!');


//select html elements
const header = document.querySelector('#header');
const changeHeaderButton = document.querySelector("#change-header-button");
const changeThemeButton = document.querySelector("#change-theme-button");
const img1 = document.querySelector("#img1");
const img2 = document.querySelector("#img2");
const img3 = document.querySelector("#img3");


//change header with button click 
changeHeaderButton.addEventListener ("click", () => {
    header.innerHTML = "POWWWWWWWWWWWWWWWWWWW";
})
    



// togle color theme 
function changeButtonText(){
    if( document.body.classlist.contains ("dark")) {
         changeThemeButton.textContent = "Switch to light Theme";
    } else {
         changeThemeButton.textContent = "Switch to Dark Theme";

    }
}

changeThemeButton.addEventListener("click", () => {
    // add/remove dark class to body
    document.body.classList.toggle("dark");
    changeButtonText();
})


//toggle image visibility
img1.addEventListener("click", () => {
    img2.classList.remove("hidden");
    img3.classList.remove("hidden");
})