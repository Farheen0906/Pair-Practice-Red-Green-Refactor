function countVowel(str){
const vowels = ['a', 'e', 'i', 'o', 'u'];
// Convert the string to an array of characters
  const characters = str.split('');
console.log(characters);
const result=[];
for(i=0; i<=characters.length;i++){
    for(j=0;j<vowels.length;j++){
     if(characters[i]===vowels[j]){
      result.push(characters[i]);
    }
}
}
console.log(result.join('\,')); 
return result;
}
module.exports = {countVowel};
countVowel("Hello");

// [ 'H', 'e', 'l', 'l', 'o' ]
// ['a', 'e', 'i', 'o', 'u'];