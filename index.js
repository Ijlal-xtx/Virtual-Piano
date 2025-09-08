
// 36 white 25 black keys
// const allKeys = document.querySelectorAll(".key");
// const blackKeys = document.querySelectorAll(".key-black");
const pianoKeyContainer = document.querySelector(".piano-keyContainer");
const whiteKeys = document.querySelectorAll(".key-white");
const latestPlayedKey = document.querySelector(".show-current-key")
const showAllPlayedCharacters = document.querySelector(".show-all-keys")
const latestCurrentCharacter = document.querySelector(".show-current-char")
let typedCharacters = ""
const pianoSounds = {
  a0: new Audio("audio/448573__tedagame__a0.ogg"),
  b0: new Audio("audio/448565__tedagame__b0.ogg"),
  c1: new Audio("audio/448544__tedagame__c1.ogg"),
  d1: new Audio("audio/448606__tedagame__d1.ogg"),
  e1: new Audio("audio/448616__tedagame__e1.ogg"),
  f1: new Audio("audio/448586__tedagame__f1.ogg"),
  g1: new Audio("audio/448557__tedagame__g1.ogg"),
  a1: new Audio("audio/448572__tedagame__a1.ogg"),
  b1: new Audio("audio/448564__tedagame__b1.ogg"),
  c2: new Audio("audio/448547__tedagame__c2.ogg"),
  d2: new Audio("audio/448607__tedagame__d2.ogg"),
  e2: new Audio("audio/448615__tedagame__e2.ogg"),
  f2: new Audio("audio/448588__tedagame__f2.ogg"),
  g2: new Audio("audio/448590__tedagame__g2.ogg"),
  a2: new Audio("audio/448571__tedagame__a2.ogg"),
  b2: new Audio("audio/448569__tedagame__b2.ogg"),
  c3: new Audio("audio/448546__tedagame__c3.ogg"),
  d3: new Audio("audio/448601__tedagame__d3.ogg"),
  e3: new Audio("audio/448614__tedagame__e3.ogg"),
  f3: new Audio("audio/448589__tedagame__f3.ogg"),
  g3: new Audio("audio/448593__tedagame__g3.ogg"),
  a3: new Audio("audio/448570__tedagame__a3.ogg"),
  b3: new Audio("audio/448568__tedagame__b3.ogg"),
  c4: new Audio("audio/448549__tedagame__c4.ogg"),
  d4: new Audio("audio/448609__tedagame__d4.ogg"),
  e4: new Audio("audio/448613__tedagame__e4.ogg"),
  f4: new Audio("audio/448585__tedagame__f4.ogg"),
  g4: new Audio("audio/448592__tedagame__g4.ogg"),
  a4: new Audio("audio/448577__tedagame__a4.ogg"),
  b4: new Audio("audio/448536__tedagame__b4.ogg"),
  c5: new Audio("audio/448532__tedagame__c5.ogg"),
  d5: new Audio("audio/448619__tedagame__d5.ogg"),
  e5: new Audio("audio/448612__tedagame__e5.ogg"),
  f5: new Audio("audio/448582__tedagame__f5.ogg"),
  g5: new Audio("audio/448599__tedagame__g5.ogg"),
  a5: new Audio("audio/448560__tedagame__a5.ogg"),
  b5: new Audio("audio/448537__tedagame__b5.ogg"),
  c6: new Audio("audio/448551__tedagame__c6.ogg"),
  d6: new Audio("audio/448604__tedagame__d6.ogg"),
  e6: new Audio("audio/448611__tedagame__e6.ogg"),
  f6: new Audio("audio/448597__tedagame__f6.ogg"),
  g6: new Audio("audio/448598__tedagame__g6.ogg"),
  a6: new Audio("audio/448575__tedagame__a6.ogg"),
  b6: new Audio("audio/448534__tedagame__b6.ogg"),
  c7: new Audio("audio/448545__tedagame__c7.ogg"),
  d7: new Audio("audio/448605__tedagame__d7.ogg"),
  e7: new Audio("audio/448610__tedagame__e7.ogg"),
  f7: new Audio("audio/448596__tedagame__f7.ogg"),
  g7: new Audio("audio/448556__tedagame__g7.ogg"),
  c8: new Audio("audio/448543__tedagame__c8.ogg"),
};

let keys = Object.keys(pianoSounds);
console.log(keys);
// playing by mouse
whiteKeys.forEach((whiteKey, index) => {
  whiteKey.addEventListener("click", () => {
    latestPlayedKey.textContent = keys[index]
    latestCurrentCharacter.textContent = whiteKey.textContent
     typedCharacters += latestCurrentCharacter.textContent
     showAllPlayedCharacters.textContent = typedCharacters
    pianoSounds[keys[index]].currentTime = 0;
    pianoSounds[keys[index]].play();
  });
});
// playing by keyboard
let keyboardKeyString = "1234567890qwertyuiopasdfghjklzxcvbnm";
let keyboardKeyArray = keyboardKeyString.split("");
window.addEventListener("keydown", (e) => {
    if(e.repeat){
        return
    }
  if (keyboardKeyArray.indexOf(e.key) > -1) {
    let currentIndex = keyboardKeyArray.indexOf(e.key);
    latestPlayedKey.textContent = keys[currentIndex]
    latestCurrentCharacter.textContent = keyboardKeyArray[currentIndex]
    typedCharacters += latestCurrentCharacter.textContent
    showAllPlayedCharacters.textContent = typedCharacters
    showAllPlayedCharacters.scrollTop = showAllPlayedCharacters.scrollHeight; // automatically scroll in overflow y axis
    pianoSounds[keys[currentIndex]].currentTime = 0;
    pianoSounds[keys[currentIndex]].play();
  }
});
