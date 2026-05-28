const loginBtn =
document.getElementById("login-btn");

loginBtn.addEventListener("click", () => {

    const username =
    document.getElementById("username").value;

    const password =
    document.getElementById("password").value;

    const role =
    document.getElementById("role").value;

    // ADMIN LOGIN

    if(role === "admin"){

        if(username === "admin"
        && password === "1234"){

            alert("Admin Login Success");

            window.location.href =
            "admin.html.html";

        }else{

            alert("Wrong Admin Credentials");

        }

    }

    // STUDENT LOGIN

    else{

        if(username !== ""
        && password !== ""){

            localStorage.setItem(
                "studentName",
                username
            );

            alert("Student Login Success");

            window.location.href =
            "index.html";

        }else{

            alert("Enter Username & Password");

        }

    }

});