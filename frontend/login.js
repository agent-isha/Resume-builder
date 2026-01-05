document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // Dummy (temporary) login check
    if (email === "" || password === "") {
        alert("Please fill all fields.");
        return;
    }

    // TEMPORARY SUCCESS LOGIN
    // In real backend → you will check in database
    alert("Login successful!");

    // Redirect to resume builder
    window.location.href = "index.html";
});
document.getElementById("loginForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: email,
            password: password
        })
    });

    const result = await response.json();

    if (result.success) {
        alert("Login successful!");
        window.location.href = "dashboard.html"; // move to resume builder
    } else {
        alert("Invalid login");
    }
});

