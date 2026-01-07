//promises chaining
const cleanroom = () => {
  return new Promise((resolve, reject) => {
    resolve("room is cleaned");
  });
};
const removegarbage = (message) => {
  return new Promise((resolve, reject) => {
    resolve(message + " Garbage is removed");
  });
};
const winicecream = (message) => {
  return new Promise((resolve, reject) => {
    resolve(message + " Icecream is won");
  });
};
/*
cleanroom()
  .then((result) => {
    console.log(result + " -> ");
    return removegarbage(result);
  })
  .then((result) => {
    console.log(result + " -> ");
    return winicecream(result);
  })
  .then((result) => {
    console.log(result + " -> ");
  });
  */
//execute all promises at a time
Promise.all([cleanroom(), removegarbage("Start:"), winicecream("Start:")]).then(
  (result) => {
    console.log("All tasks completed");
  }
);
