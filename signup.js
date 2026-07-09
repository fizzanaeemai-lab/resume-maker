const signupForm = document.querySelector("#signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = signupForm.querySelector('input[placeholder="Name"]').value.trim();
        const email = signupForm.querySelector('input[placeholder="Email Address"]').value.trim();
        const password = signupForm.querySelector('input[placeholder="Password"]').value.trim();
        const repeatPassword = signupForm.querySelector('input[placeholder="Repeat Password"]').value.trim();
        const termsChecked = signupForm.querySelector('input[type="checkbox"]').checked;

        // ✅ empty check
        if (!name || !email || !password || !repeatPassword) {
            Swal.fire("Error", "Please fill all fields", "error");
            return;
        }

        // ✅ password match
        if (password !== repeatPassword) {
            Swal.fire("Error", "Passwords do not match", "error");
            return;
        }

        // ✅ terms check
        if (!termsChecked) {
            Swal.fire("Error", "Accept Terms first", "error");
            return;
        }

        let users = JSON.parse(localStorage.getItem("users")) || [];

        // ✅ unique email
        if (users.some(u => u.email === email)) {
            Swal.fire("Error", "Email already exists", "error");
            return;
        }

        // ✅ save user
        users.push({
            name: name,
            email: email,
            password: password
        });

        localStorage.setItem("users", JSON.stringify(users));

        Swal.fire({
            icon: "success",
            title: "Account Created",
            text: "You can login now"
        }).then(() => {
            signupForm.reset();
            window.location.href = "login.html";
        });
    });
}


// ================= LOGIN =================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        const users = JSON.parse(localStorage.getItem("users")) || [];

        // ✅ match email + password
        const matchedUser = users.find(u =>
            u.email === email && u.password === password
        );

        if (!matchedUser) {
            Swal.fire({
                icon: "error",
                title: "Invalid Login",
                text: "Email or Password incorrect"
            });
            return;
        }

        // ✅ success redirect
        Swal.fire({
            icon: "success",
            title: "Login Successful",
            text: "Redirecting..."
        }).then(() => {
            window.location.href = "cvcreation.html";
        });
    });
}