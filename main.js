function reverseString(str) {
    var reversed = "";
    for (var i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}
console.log(reverseString("hello gomycode"));

function countCharacters(str) {
    return str.length;
}
console.log(countCharacters("hello gomycode"));

function capitalizeWords(sentence) {
    var words = sentence.split(" ");
    for (var i = 0; i < words.length; i++) {
        var w = words[i];
        words[i] = w.charAt(0).toUpperCase() + w.slice(1);
    }
    return words.join(" ");
}
console.log(capitalizeWords("hello gomycode"))

function findMax(arr) {
    var max = arr[0];
    for (var i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

console.log(findMax([2, 9, 5, 20, 3]));

function findMin(arr) {
    var min = arr[0];
    for (var i = 1; i < arr.length; i++) {
        if (arr[i] < min) {
            min = arr[i];
        }
    }
    return min;
}

console.log(findMin([2, 9, 5, 20, 3]));

function sumArray(arr) {
    var sum = 0;
    for (var i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}

console.log(sumArray([1, 2, 3, 4, 5]));

function factorial(n) {
    var result = 1;
    for (var i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
}
console.log(factorial(4));

function Prime(num) {
    if (num < 2) return false;
    for (var i = 2; i < num; i++) {
        if (num % i === 0) return false;
    }
    return true;
}

console.log(Prime(1));
console.log(Prime(2));

function fibonacci(n) {
    var seq = [0, 1];
    for (var i = 2; i < n; i++) {
        seq[i] = seq[i-1] + seq[i-2];
    }
    return seq;
}

console.log(fibonacci(10));
