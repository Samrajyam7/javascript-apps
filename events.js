//event logic
let btnvalue = document.getElementById("demo");
function first() {
  alert("hi");
}
function second() {
  alert("hello");
}
const overlogic = () => {
  infovalue.style.color = "blue";
};
const outlogic = () => {
  infovalue.style.color = "";
};
const unamevalue = () => {
  let name = unamevalue;
  uvalue.textcontent = name;
};

//btnvalue.onclick = first();
//btnvalue.onclick = second();
//
btnvalue.addEventListener("click", first);
btnvalue.addEventListener("click", second);
infovalue.addEventListener("mouseover", overlogic);
infovalue.addEventListener("mouseout", outlogic);
uname.addEventListener("input", unamevalue);
