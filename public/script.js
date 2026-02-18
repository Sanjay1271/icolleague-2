const API = "/api";

// REGISTER
async function register() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    await fetch(`${API}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
    });

    alert("Registered Successfully");
    window.location = "login.html";
}

// LOGIN
async function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const res = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    localStorage.setItem("token", data.token);
    localStorage.setItem("role", data.role);

    if (data.role === "admin")
        window.location = "admin.html";
    else
        window.location = "dashboard.html";
}

// CHAT
async function sendMessage() {
    const message = document.getElementById("message").value;

    const res = await fetch(`${API}/chat`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ message })
    });

    const data = await res.json();

    document.getElementById("chatBox").innerHTML +=
        `<p><b>You:</b> ${message}</p>
         <p><b>Bot:</b> ${data.reply}</p>`;
}

// LOGOUT
function logout() {
    localStorage.clear();
    window.location = "login.html";
}
