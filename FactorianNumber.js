const prompt = require("prompt-sync")();
let userInput = Number(prompt("Enter an integer"));

  while (userInput < 0) {
       console.log("Invalid number:");
       userInput = Number(prompt("Please enter a positive integer: "));
  }
        let counter = 1;
     while(counter <= userInput){
        userInput++;
        counter *= userInput;
     }
console.log(`The factorial is${counter}`);
























/*let UserInput = number(prompt("enter an integer"));
        
    while(UserInput <= 0){
    console.log("invalid number: ");
        console.log("please enter a valid number: ");
    break;
    }
        let factor = 1;

     while(factor >= UserInput){
        factor *= UserInputs;
      factor--; 
   }
 
console.log(`the factorian of this number is ${UserInput}`);*/
     
