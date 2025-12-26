let button = document.getElementById("button");


button.addEventListener("click", function(){
    button.textContent = "Loading....";
    
    setTimeout(function(){
        button.textContent = "Show Loading";
        setTimeout(function(){
            button.textContent = "Loading.......";
        }, 1000);
    }, 1000);
});