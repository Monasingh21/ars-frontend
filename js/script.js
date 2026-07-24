function signUp() {

  let fullName = document.getElementById("fullName").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let role = document.getElementById("role").value;

  let responseSpan = document.getElementById("responseSpan");

  if (fullName == "" || email == "" || password == "" || role == "") {

    if (fullName == "") {
      document.getElementById("fullName").style.border = "2px solid red";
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

  let requestBody =
    "fullName=" + fullName +
    "&email=" + email +
    "&password=" + password +
    "&role=" + role;

  const xmlhttp = new XMLHttpRequest();

  xmlhttp.onload = function () {

    let responseText = this.responseText;

    if (responseText == "success") {

      responseSpan.innerHTML = "<font color='green'>Sign Up Successful</font>";

    } else {

      responseSpan.innerHTML = "<font color='red'>Sign Up Unsuccessful</font>";

    }
  };

  xmlhttp.open("POST", "http://localhost:8080/user/signup", true);
  xmlhttp.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
  xmlhttp.send(requestBody);
}

function signIn() {

  let email = document.getElementById("signinEmail").value;
  let password = document.getElementById("signinPassword").value;

  let responseSpan = document.getElementById("signinResponse");

  if (email == "" || password == "") {

    if (email == "") {
      document.getElementById("signinEmail").style.border = "2px solid red";
    }

    if (password == "") {
      document.getElementById("signinPassword").style.border = "2px solid red";
    }

    responseSpan.innerHTML = "<font color='red'>Please fill all the fields.</font>";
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

      setTimeout(function () {

        window.location = "dashboard.html";

      }, 1000);

    } else {

      responseSpan.innerHTML = "<font color='red'>Invalid Email or Password</font>";

    }
  };

  xmlhttp.open("POST", "http://localhost:8080/user/signin", true);
  xmlhttp.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
  xmlhttp.send(requestBody);
}

function updateUser() {

  let user = {

    userId: document.getElementById("updateId").value,
    fullName: document.getElementById("updateName").value,
    email: document.getElementById("updateEmail").value,
    password: document.getElementById("updatePassword").value,
    role: document.getElementById("updateRole").value

  };

  fetch("http://localhost:8080/user/update", {

    method: "PUT",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify(user)

  })

    .then(res => res.text())

    .then(data => {

      document.getElementById("updateResponse").innerHTML = data;

    });
}

function deleteUser() {

  let id = document.getElementById("deleteId").value;

  fetch("http://localhost:8080/user/delete/" + id, {

    method: "DELETE"

  })

    .then(res => res.text())

    .then(data => {

      document.getElementById("deleteResponse").innerHTML = data;

    });
}