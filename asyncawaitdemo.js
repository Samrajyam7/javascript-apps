//Asyncawaitdemo
const movierating = () => {
  return new Promise((resolve, reject) => {
    let rating = 7;
    if (rating > 4) {
      resolve("good movie");
    } else {
      reject("bad movie");
    }
  });
};
const result = async () => {
  //async keyword is used to declare an asynchronous function
  try {
    const data = await movierating(); //await keyword is used to wait until the promise is resolved or rejected
    console.log(data);
  } catch (error) {
    console.log(error);
  }
};
result();
