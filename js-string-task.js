/**
 * Task: 1 
 * Count how many times a string has the letter a
 * Task: 2
 * Count how many times a string has the letter a or A
 */

const word = 'Bangladesh';
let aSmall = 0;
let aBig = 0;
for (const letter of word) {
    if(letter ==="a"){
        aSmall++
    }else if (letter === 'A'){
        aBig++
    }
}
console.log(aSmall);
console.log(aBig);


/**
 * Task: 3
 * Check whether a string contains all the vowels a, e, i, o, u
 */

const vowelsWord = 'Abstemious';
const vowelsLower = vowelsWord.toLowerCase()
if(vowelsLower.includes('a') && vowelsLower.includes('e') && vowelsLower.includes('i') && vowelsLower.includes('o') && vowelsLower.includes('u')){
    console.log('All vowels includes');
}else{
    console.log('All vowels not includes');
}

/**
 * Task: 4
 * If a given string has either x, replace x by y. if the given string has X, replace it by Y.
 */

const smallX = 'xylem';
if (smallX.includes('x')) {
    console.log(smallX.replace('x', 'y'));
}else if(smallX.includes('X')){
    console.log(smallX.replace('X', 'Y'));
}

/**
 * Task: 5
 * Capitalize Every first Letter of each word in a String
 */

const sentence = 'i am a good boy';
const spelitSentence = sentence.split(" ");

for (const wo of spelitSentence) {
    console.log(wo.charAt(0).toUpperCase().concat(wo.slice(1)));;
}