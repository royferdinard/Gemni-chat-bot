window.addEventListener("load", ()=>{
     setTimeout(()=>{
         document.querySelector('.container').style.display = "block";
        document.querySelector('.load').style.display = "none";
        document.body.style.backgroundColor = "#ccc";
     }, 3000);

     document.body.style.backgroundColor = "white";
});