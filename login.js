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
            localStorage.setItem("loggedInUser", matchedUser.email);
window.location.href = "click.html";
        });
    });
}