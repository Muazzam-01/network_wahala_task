function PowerOfTwo(number) {
    let value = 1;

    while (value < number) {
        value = value * 2;
    }

    return value === number;
}

console.log(isPowerOfTwo(16));
