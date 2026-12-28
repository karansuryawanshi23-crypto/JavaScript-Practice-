let div = document.querySelector("div");
let ul = document.querySelector("ul");
let lis = document.querySelectorAll("li");


div.addEventListener("click", function(){
    console.log("Div was Clicked")
});
ul.addEventListener("click", function(event){
    event.stopPropagation();
    console.log("ul was Clicked")
});
for(li of lis) {
    li.addEventListener("click",function(event){
        event.stopPropagation();
        console.log("Li Was Clicked ")
    })
}

// these is called event bubbling it calls parent event automatciaccly for evry child 
// so add stop  Propgation to avoid event bubbling 
// event stop propagation