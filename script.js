
var form = document.getElementById("myform")

form.addEventListener("submit", function (event) {
    event.preventDefault()
    let name = document.getElementById("name").value.trim()
    let email = document.getElementById("email").value.trim()
    let password = document.getElementById("password").value.trim()

    let errormsg = "";

    if (name === "") {
        errormsg = "name cannot be empty";

    }
    else if (!email.includes("@")) {
        errormsg = "plese enter a valid email";


    }
    else if (password.length < 6) {
        errormsg = "password should be of 6 letter";


    }

    if (errormsg) {
        document.getElementById("error").textContent = errormsg
    }

    else {
        document.getElementById("error").textContent = ""
        alert("form has been submt")
    }


})