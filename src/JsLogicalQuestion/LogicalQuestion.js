// 1 . Sum of Even Numbers 

function sumEvenNumber(arr){
    return arr.filter((num)=>num % 2 === 0).reduce((sum,num)=>sum+num,0)
}
console.log(sumEvenNumber([1, 2, 3, 4, 5, 6]))  // 12

//Anagram check 
function isAnagram(str1 , str2){
    const first = str1.toLowerCase().split("").sort().join(""); 
    const second = str2.toLowerCase().split(''.sort().join(""))
    return first === second
}
console.log(isAnagram("listen","silent"))   // true

//Factorial

function factorial(num){
    if(num === 0 || num === 1){
        return 1 
    }
    return num * factorial(num-1)
}
console.log(factorial(5))


// Capitalize word 
function capitalizeWords(sentence){
    return sentence.split(' ').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ")
}
console.log(capitalizeWords("react machine"))   // REACT MACHINE

