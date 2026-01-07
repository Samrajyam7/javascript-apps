//object creation
const movieInfo = {
  movie_title: "OG",
  Hero_name: "pawan kalyan",
  Director: "Sujeeth Reddy",
};
//to get specific property
console.log(movieInfo.Director); //dot property
console.log(movieInfo["Hero_name"]); //accesser
for (let info in movieInfo) {
  console.log(movieInfo[info]);
}
//Object.keys we use this when we want to retreive (titles)/keys
Object.keys(movieInfo).forEach((key) => {
  console.log(key);
});
//object.values(in this we can retrieve values)
Object.values(movieInfo).forEach((value) => {
  console.log(value);
});
//object.entries(in this we can retrieve both keys/ titles and values)
Object.entries(movieInfo).forEach((entry) => {
  console.log(entry[0] + ":" + entry[1]);
});
//example
const myObj = {
  name: "John",
  age: 30,
  cars: [
    { name: "Ford", models: ["Fiesta", "Focus", "Mustang"] },
    { name: "BMW", models: ["320", "X3", "X5"] },
    { name: "Fiat", models: ["500", "Panda"] },
  ],
};
console.log(myObj.cars[0].models);
//cart objects
const cartItems = {
  items: [
    { pid: 121, pname: "Drone", pprice: 3000 },
    { pid: 122, pname: "AC", pprice: 30000 },
  ],
  shippingAddres: {
    addressline1: "Guntur",
    addressline2: "sekuru",
    pincode: 522213,
  },
  userinfo: {
    userid: 120,
    user_name: "samrajyam",
  },
};
console.log(cartItems.userinfo.user_name);
//we need to explpore new methods in object
