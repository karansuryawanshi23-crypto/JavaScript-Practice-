// Gusiing game 


const maxx = console.log("Enter Range Of Number ")

const random  = Math.floor(Math.random()*maxx )+ 1;

let guess = console.log("Guess The Number ");

while (true) {
    if(guess<random){
        guess = console.log("Guess Is Smaller Than Random Value ")
        
    }else if(guess==random){
        console.log("Congrats!! Your Predicted Random Value ", random)
        break;
    }else {
        guess = console.log("Guess Is Large Than Random Value  ")
    }
    
}
