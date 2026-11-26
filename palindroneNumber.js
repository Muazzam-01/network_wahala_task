function palindroneNumber(Value){

  let number = Value;
  let reversedNumbers = 0;

  while (number > 0) {

    let digit = number % 10;
    reversed = reversed * 10 + digit;
    number = Math.floor(number / 10);
}
  if (number == reversedNumbers){
     sonsole.log(true);
  }
 else 
    console.log(false);
}
console.log(palindroneNumber(2344));

