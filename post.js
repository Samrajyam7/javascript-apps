//api calling
const getdetails = async () => {
  //request data gathering logic
  const userid = document.getElementById("userid").value;
  const para = document.getElementById("sample");
  const result = document.getElementById("simple");
  //validation logic
  if (userid == "") {
    alert("Please enter user id");
  }
  //business logic
  para.style.display = "block";
  result.innerHTML = "";
  //calling multiple APIs(or) promises
  try {
    const [userresult, postresult] = await Promise.all([
      fetch(`https://jsonplaceholder.typicode.com/users/${userid}`),
      fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userid}`),
    ]);
    const useriddata = await userresult.json();
    const postdata = await postresult.json();
    //show result on browser
    result.innerHTML = `
      <h3>${useriddata.name}</h3>
      <h2>${useriddata.email}</h2>
      <h3>Posts</h3>
      <ul>
        ${postdata.map((item) => `<li>${item.title}</li>`).join("")}
        </ul>
      `;
  } catch (error) {
    result.innerHTML = "Something went wrong";
  }
};
