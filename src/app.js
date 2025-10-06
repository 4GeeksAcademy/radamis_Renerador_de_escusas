import "bootstrap";
import "./style.css";




window.onload = function() {
  //write your code here
  console.log("Hello Rigo from the console!");
  excuseGenerator();
};

function excuseGenerator(){
let who = ['pero', 'porque', 'porque', 'pero'];
let action = ['me levanté', 'desperté', 'desperté', 'me levanté'];
let what = ['con mucho', 'con', 'con', 'con mucho'];
let when = ['sueño', 'sueño', 'pereza', 'pereza'];


let random1 = Math.floor(Math.random() * who.length);
let random2 = Math.floor(Math.random() * action.length);
let random3 = Math.floor(Math.random() * what.length);
let random4 = Math.floor(Math.random() * when.length);
let excuse = who[random1] + " " + action[random2] + " " + what[random3] + " " + when[random4];
document.getElementById("Frase").innerHTML = excuse;
}