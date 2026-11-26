function reverseInteg(inputs)
  let number = inputs;  
    let reversed = 0;

    while (number > 0) {

        let digit = number % 10;
       reversed = reversed * 10 + digit;
        number = Math.floor(number / 10);
    }

    return reversed * number;
}
console.log(reverseInteger(-123));
