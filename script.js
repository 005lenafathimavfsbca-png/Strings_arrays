// 1: Reverse a String
function reverseString(str) {
    return str.split("").reverse().join("");
}

console.log(reverseString("hello"));

// 2: Check for Palindrome
function checkPalindrome(str) {
    return str === str.split("").reverse().join("");
}

console.log(checkPalindrome("madam")); // true
console.log(checkPalindrome("hello")); // false

// Question 3: Count Character Frequency
function countFrequency(str) {
    let count = {};

    for (let i = 0; i < str.length; i++) {
        let ch = str[i];

        if (count[ch]) {
            count[ch]++;
        } else {
            count[ch] = 1;
        }
    }

    return count;
}

console.log(countFrequency("banana"));

// Question 4: Find the Longest Word
function longestWord(str) {
    let words = str.split(" ");
    let longest = "";

    for (let i = 0; i < words.length; i++) {
        if (words[i].length > longest.length) {
            longest = words[i];
        }
    }

    return longest;
}

console.log(longestWord("JavaScript is an amazing language"));

// Question 5: Remove Duplicate Characters

function removeDuplicate(str) {
    let result = "";

    for (let i = 0; i < str.length; i++) {
        if (!result.includes(str[i])) {
            result += str[i];
        }
    }

    return result;
}

console.log(removeDuplicate("programming"));

// Question 6: Find the Second Largest Number
function secondLargest(arr) {
    arr = [...new Set(arr)];
    arr.sort(function(a, b) {
        return b - a;
    });

    return arr[1];
}

console.log(secondLargest([5,2,8,1,8,6]));


// Question 7: Remove Duplicates from an Array
function removeDuplicates(arr) {
    return [...new Set(arr)];
}

console.log(removeDuplicates([1,2,2,3,4,4,5]));

// Question 8: Find Missing Number
function findMissing(arr) {
    for (let i = 1; i <= arr.length + 1; i++) {
        if (!arr.includes(i)) {
            return i;
        }
    }
}

console.log(findMissing([1,2,3,5]));

// Question 9: Rotate an Array

function rotateArray(arr, k) {
    return arr.slice(-k).concat(arr.slice(0, -k));
}

console.log(rotateArray([1,2,3,4,5], 2));

//Question 10: Group Anagrams
