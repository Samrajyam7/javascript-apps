//promises syntax
const movierating = new Promise((resolve, reject) => {
  let rating = 3;
  if (rating > 4) {
    resolve("good movie");
  } else {
    reject("waste of your time");
  }
});
movierating
  .then((result) => {
    //callback for resolve
    console.log(result); //good movie
  })
  .catch((result) => {
    //callback for reject
    console.log(result); //waste of your time
  });
