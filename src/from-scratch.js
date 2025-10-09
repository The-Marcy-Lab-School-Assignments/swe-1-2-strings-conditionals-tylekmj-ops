const measureRain = (inches) => {
  if (inches <= 0) {
    return `drought`;
  } else if (inches <= 2) {
    return `dry`;
  } else if (inches <= 4) {
    return `average`;
  } else if (inches <= 6) {
    return `rainy`;
  } else {
    return `flood`;
  }
};

const happyBirthdayPet = (breed, age) => {
  if (breed == "snake") {
    return "Hiss hiss!";
  } else if (breed == "cat" && age < 5) {
    return "Mew mew!";
  } else if (breed == "cat" && age >= 5) {
    return "Meow meow!";
  } else if (breed == "dog" && age < 5) {
    return "Arf arf!";
  } else if (breed == "dog" && age < 10) {
    return "Woof woof!";
  } else if (breed == "dog" && age >= 10) {
    return "Boof!";
  } else {
    return "Happy birthday!";
  }
};

const funTypes = (jsType) => {
  if (typeof jsType == "string") {
    return "That's just some text.";
  } else if (typeof jsType == "number") {
    return "That's a good number.";
  } else if (typeof jsType == "boolean") {
    return "To bool, or not to bool?";
  } else if (typeof jsType == "undefined") {
    return "Nothing, but I didn't set that.";
  } else if (jsType == null) {
    return "Nothing, and I did set that.";
  } else if (typeof jsType == "object") {
    return "Anybody got the key?";
  } else if (Array.isArray(jsType) == true) {
    return "I order you to be indexed.";
  } else if (jsType == NaN) {
    return "Well, now you're just showing off.";
  }
};

const rounder = (float, roundingSetting) => {
  if (roundingSetting == "up") {
    return Math.ceil(float);
  } else if (roundingSetting == "down") {
    return Math.floor(float);
  } else if (roundingSetting == "honest") {
    return Math.round(float);
  }
};

const formatName = (first, last) => {
  let fullFirst = first[0].toUpperCase();
  let fullLast = last[0].toUpperCase();

  for (let i = 1; i < first.length; i++) {
    fullFirst += first[i].toLowerCase();
  }

  for (let i = 1; i < last.length; i++) {
    fullLast += last[i].toLowerCase();
  }

  return `${fullFirst} ${fullLast}`;
};

const extractDomain = (email) => {
  let domain = email.indexOf("@");

  return email.slice(domain, email.length);
};

const startsWithVowel = (str) => {
  let firstLetter = str[0];

  if (
    firstLetter == "a" ||
    firstLetter == "e" ||
    firstLetter == "i" ||
    firstLetter == "o" ||
    firstLetter == "u"
  ) {
    return true;
  } else {
    return false;
  }
};

debugger
//Used chatgpt to ask for more clarity on the question because I was having trouble comprehending what was being asked here
const rotate = (str, num) => {
  let newstr = ""
  let slicedstr = str.slice(num - 1, str.length)
  let revSliced = str.slice(0, num - 1)

  newstr += slicedstr
  newstr += revSliced
  return newstr
};
console.log(rotate("hello", 3))
module.exports = {
  measureRain,
  happyBirthdayPet,
  funTypes,
  rounder,
  formatName,
  extractDomain,
  startsWithVowel,
  rotate,
};
