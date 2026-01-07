//Dom manipulation methods
document.getElementById("first").innerHTML = "Good For Study";
document.getElementById("second").style.color = "Green";
const element = document.createElement("h2"); //for adding new tag to html page by javascript
element.innerText = "WelcomeTo CAI";
document.body.appendChild(element);
document.getElementById("second").setAttribute("class", "highlighted");
