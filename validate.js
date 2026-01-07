//validation logic
function validate() {
  //request data gathering logic
  let uname = document.getElementById("username").value;
  let password = document.getElementById("password").value;
  let regex = /^[a-z][A-Z]$/;

  //validation logic
  if (uname == "") {
    alert("please enter username");
    return false;
  }
  if (password == "") {
    alert("please enter password");
    return false;
  }
  if (password.length <= 8 || password.length > 12) {
    alert("pasword should be minimum 8 characters and maximum 12 characters");
    return false;
  }
  if (!regex.test(password)) {
    alert("password should be combination of small and capital letters");
    return false;
  }
  return true;
}
