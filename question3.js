function isPalindrome(n) {
    let original = n.toString();
    let reversed = original.split("").reverse().join("");
    return original == reversed;
}

let N = parseInt(prompt("Enter N:"));
let K = parseInt(prompt("Enter K:"));

let answer = -1;

for (let X = 0; X <= 100000; X++) {
    let val = N + X;
    if (isPalindrome(val) && val % K == 0) {
        answer = X;
        break;
    }
}

alert(answer);
