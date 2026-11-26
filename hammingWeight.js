function hammingWeight(number) {
    let count = 0;

    while (number > 0) {
        let digit = number % 2;

        if (digit === 1) {
            count++;
        }

        number = Math.floor(number / 2);
    }

    return count;
}

console.log(hammingWeight(11));
