// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"

function reverseString(str){
    let reversed = ""
    for(let i= str.length - 1 ; i>=0 ; i--){
        reversed += str[i]
    }
    return reversed
}
console.log(reverseString("problemsolving"))



// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false

function palindrome(str){
    let reversed = ""
    for(let i = str.length - 1 ; i>=0 ; i--){
        reversed += str[i]
    }
    if(reversed==str){
            return true
        }else {
            return false
        }
}
console.log(palindrome("marie"))
console.log(palindrome("level"))




// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9

function maximum(arr){
    for(let i=0 ; i<arr.length ; i++){
        let max = arr[0]
        for( i = 1 ; i<arr.length ; i++){
            if(arr[i]>max )
                max= arr[i]
        }
        return max
    }
}
console.log(maximum([1,5,3,9,80]))



// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120

function factorial(n){
    let result = 1
    for(let i = n ; i > 0 ; i--){
        result  = result * i
    }
        return result
}
console.log(factorial(6))




// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)

function primeNumber(x){
    for(let i = 2 ; i<x ; i++){
        if(x % i ==0){
            return false
        }
        else{
            return true 
        }
    }
}
console.log(primeNumber(3))


// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]

function removeDuplicates(arr) {
    let result = []
    for (let i = 0; i < arr.length; i++) {
        let found = false;
        for (let j = 0; j < result.length; j++) {
            if (arr[i] ==result[j]) {
                found = true
            }
        }
        if (found == false) {
            result[result.length] = arr[i]
        }
    }
    return result
}
console.log(removeDuplicates([1,2,2,3,4,5,1,4,1]))



// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55

function missingNumber(arr){
    for(let number= 1 ; number<=100 ; number++){
        let found = false 
        for(let i =0 ; i <arr.length ; i++){
            if(number==arr[i]){
                found = true 
            }
        }
        if(found==false)
        return number
    }
}
console.log(missingNumber([1,2,3,5,6,7,8,9]))




// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"
function capaitalaize(str){
    let words =str.split(" ")
    for(let i = 0 ; i<words.length ; i++){
       words[i]= words[i].charAt(0).toUpperCase() + words[i].slice(1)
    }
     return words.join(" ")

}
console.log(capaitalaize("hello i'm marie"))



// 9. Anagram Check 
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false
function isAnagram(str1 , str2){
    if(str1.length!=str2.length){
        return false
    }
    let arr2= str2.split("")
    for(let i=0 ; i<str1.length ; i++){
        let found = false 
        for(let j = 0 ; j<arr2.length ; j++){
            if(str1[i]==arr2[j]){
                arr2[j]= "*"
            found = true 
            break
            }
        }
        if(found==false){
            return false
        }
    }
    return true
}

console.log(isAnagram("heart" , "earth"))
console.log(isAnagram("state" , "taste"))
console.log(isAnagram("hello" , "world"))
console.log(isAnagram("hi" , "marie"))


// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]


    function chunkArray(arr, size) {
    let result = []
    for (let i = 0; i < arr.length; i += size) {
        let chunk = []
        for (let j = i; j < i + size && j < arr.length; j++) {
            chunk[chunk.length] = arr[j]
        }
        result[result.length] = chunk;
    }

    return result;
}
console.log(chunkArray([1, 2, 3, 4, 5, 6, 7, 8 , 9 ,10 , 11], 4))



// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]

function pairNumbers(arr , target){
    for(let i = 0 ; i <arr.length ; i++){
        for(let j = i+1 ; j<arr.length ; j++){
            if(arr[i]+arr[j]==target){
                return [arr[i] , arr[j]]
            }
        }
    }
}
console.log(pairNumbers([10, 5, 3, 7, 8, 4], 10))






// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]

function rotateLeft(arr, n) {
    let result = [];
    for (let i = n; i < arr.length; i++) {
        result[result.length] = arr[i];
    }
    for (let j = 0; j < n; j++) {
        result[result.length] = arr[j];
    }
    return result;
}
console.log(rotateLeft([9,6,11,8,5,4,23], 3))



// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]
function intersection(arr1 , arr2){
    let result = []
        for(let i = 0 ; i<arr1.length ; i++){
            for(let j = 0 ; j <arr2.length ; j++){
            if(arr1[i]==arr2[j]){
                result[result.length]=arr1[i]
                break;
            }
        }

    }
    return result
}
console.log(intersection([1, 2, 3, 4], [3, 4, 5, 6]))


// 14. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]

function flattenArray(arr){
    let result = []
    for(let i = 0 ; i<arr.length ; i++){
        if(typeof arr[i]== "number"){
            result[result.length]=arr[i]
        }
        else{
            let inner = flattenArray(arr[i])
            for(let j = 0 ; j<inner.length ; j++){
                result[result.length]=inner[j]
            }
        }
    }
    return result 
}
console.log(flattenArray([1, [2, 3], [4, [5, 6]]]))





// 15. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"

function longestWord(sentence){
    let word = sentence.split(" ")
    let longest = word[0]
    for(let i =1 ; i<word.length ; i++){
        if(word[i].length>longest.length){
            longest = word[i]
        }
    }
    return longest 
}
console.log(longestWord("I love programming in javascript"))




// 16. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'
function mostFrequentElement(arr){
    let maxCount = 0 
    let mostFrequent 
    for(let i = 0 ; i <arr.length ; i++){
        let count = 0 
        for(let j = i+1 ; j<arr.length ; j++){
            if(arr[i]==arr[j]){
                count++
            }
        }
        if(count>maxCount){
            maxCount = count 
            mostFrequent = arr[i]
        }
    }
    return mostFrequent
}
console.log(mostFrequentElement([1, 2, 3, 2, 2, 4, 5, 2]))
console.log(mostFrequentElement(['a', 'b', 'c', 'a', 'b', 'a']))



// 17. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)

function nonRepeating(str){
    for(let i = 0 ; i <str.length ; i++){
        let count = 0
        for(let j = 0 ; j<str.length ; j++ ){
            if(str[i]==str[j])
                count++
        }
        if(count==1){
            return str[i]
        }
            
    }
    return null
}
console.log(nonRepeating("sweets"))
console.log(nonRepeating("ababcc"))


// 18.Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]

function differenceArrays(arr1 , arr2){
    let result = []
    for(let i = 0 ; i<arr1.length ; i++){
        let found = false 
        for(let j = 0 ; j<arr2.length ; j++){
            if(arr1[i]==arr2[j]){
            found= true 
            break
            }
        }
        if(found==false){
            result[result.length]=arr1[i]
        }
    }

    for(let i =0 ;i<arr2.length ; i++){
        let found = false
        for(let j = 0 ; j<arr1.length ; j++){
            if(arr2[i]==arr1[j]){
                found=true
                break
            }
        }
            if(found==false){
                result[result.length]=arr2[i]
            }
    }
    return result 
}
console.log( differenceArrays([1, 2, 3, 5], [3, 4, 5]))