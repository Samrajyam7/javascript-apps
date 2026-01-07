//promises syntax
const randomnumber = new Promise((resolve, reject) => {
  let randomGen = Math.floor(Math.random() * 100); //generating random number between 0-99 for this we use Math.random() function
  console.log(randomGen);
  if (randomGen > 50) {
    resolve("positive");
  } else {
    reject("negative");
  }
});
randomnumber
  .then((result) => {
    //callback for resolve
    console.log(result); //positive
  })
  .catch((result) => {
    //callback for reject
    console.log(result); //waste of your time
  });
