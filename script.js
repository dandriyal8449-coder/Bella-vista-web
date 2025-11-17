const navMenu = document.querySelector('.navbar-menu')
const menuIcon = document.querySelector('.menu-icon')

navMenu.style.maxHeight = "0px";

menuIcon.addEventListener('click', () =>{
    if(navMenu.style.maxHeight === "0px"){
        navMenu.style.maxHeight = "300px";
    }
    else{
        navMenu.style.maxHeight = "0px";
    }
})
