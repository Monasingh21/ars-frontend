function signUp() {
  let fullName = document.getElementById("fname").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let role = document.getElementById("role").value;

  let responseSpan = document.getElementById("responseSpan");

  if (fullName == "" || email == "" || password == "" || role == "") {

    if (fullName == "") {
      document.getElementById("fname").style.border = "2px solid red";
    }

    if (email == "") {
      document.getElementById("email").style.border = "2px solid red";
    }

    if (password == "") {
      document.getElementById("password").style.border = "2px solid red";
    }

    if (role == "") {
      document.getElementById("role").style.border = "2px solid red";
    }

    responseSpan.innerHTML = "<font color='red'>Please fill all the fields.</font>";

    return;
  }

  let requestBody = "fname=" + fullName +
    "&email=" + email +
    "&password=" + password +
    "&role=" + role;

  const xmlhttp = new XMLHttpRequest();

  xmlhttp.onload = function () {
    let responseText = this.responseText;

    if (responseText == "success") {
      responseSpan.innerHTML =
        "<font color='green'>Sign Up Successful</font>";
    } else {
      responseSpan.innerHTML =
        "<font color='red'>Sign Up Unsuccessful</font>";
    }
  }

  xmlhttp.open("POST", "http://localhost:8080/user", true);
  xmlhttp.setRequestHeader(
    "Content-Type",
    "application/x-www-form-urlencoded"
  );
  xmlhttp.send(requestBody);
}








function signIn() {

  let email = document.getElementById("signinEmail").value;
  let password = document.getElementById("signinPassword").value;

  let responseSpan = document.getElementById("signinResponse");

  if (email == "" || password == "") {

    if (email == "") {
      document.getElementById("signinEmail").style.border =
        "2px solid red";
    }

    if (password == "") {
      document.getElementById("signinPassword").style.border =
        "2px solid red";
    }

    responseSpan.innerHTML =
      "<font color='red'>Please fill all the fields.</font>";

    return;
  }

  let requestBody =
    "email=" + email +
    "&password=" + password;

  const xmlhttp = new XMLHttpRequest();

  xmlhttp.onload = function () {

    let responseText = this.responseText;

    if (responseText == "success") {
      responseSpan.innerHTML =
        "<font color='green'>Sign In Successful</font>";
    } else {
      responseSpan.innerHTML =
        "<font color='red'>Invalid Email or Password</font>";
    }
  };

  xmlhttp.open("POST", "http://localhost:8080/user/signin", true);

  xmlhttp.setRequestHeader(
    "Content-Type",
    "application/x-www-form-urlencoded"
  );

  xmlhttp.send(requestBody);
}