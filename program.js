function Capitalize(val) {
  return String(val).charAt(0).toUpperCase() + String(val).slice(1);
}
function reverseString(string) {
  return string.split("").reverse().join("");
}
let Calculator = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  multiplty: (a, b) => a * b,
  divide: (a, b) => a / b,
};
const alphabet = [];
for (let i = 97; i <= 122; i++) {
  alphabet.push(String.fromCharCode(i));
}

function CaseserChiper(string, key) {
  let EncryptedWord = [];
  let ListofWord = string.split("");
  for (let i = 0; i < ListofWord.length; i++) {
    let ascii = GetASCII(ListofWord[i]);
    if (ascii > 64 && ascii < 91) {
      EncryptedWord.push(EncryptBig(ascii, key));
    } else if (ascii > 96 && ascii < 123) {
      EncryptedWord.push(EncryptSmall(ascii, key));
    } else EncryptedWord.push(ListofWord[i]);
  }
  return EncryptedWord.join("");
}
function EncryptSmall(ascii, key) {
  let newAscii = ascii + key;
  if (newAscii > 122) return String.fromCharCode(newAscii - 122 + 96);
  return String.fromCharCode(newAscii);
}
function EncryptBig(ascii, key) {
  let newAscii = ascii + key;
  if (newAscii > 90) return String.fromCharCode(newAscii - 90 + 64);
  return String.fromCharCode(newAscii);
}
function GetASCII(character) {
  return character.charCodeAt(0);
}
function analyzeArray(array = []) {
  return {
    average: () => {
      return (
        array.reduce(
          (accumulator, currentValue) => accumulator + currentValue,
          0
        ) / array.length
      );
    },
    min: () => Math.min(...array),
    max: () => Math.max(...array),
    length: () => array.length,
  };
}
export { Capitalize, CaseserChiper, reverseString, Calculator, analyzeArray };
