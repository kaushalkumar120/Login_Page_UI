// 🌙 Dark Mode Toggle
const toggle = document.getElementById("themeToggle");

toggle.onclick = () => {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        toggle.innerText = "☀️";
    } else {
        toggle.innerText = "🌙";
    }
};

// 👁️ Password Toggle
const pass = document.getElementById("password");
const togglePass = document.getElementById("togglePass");

togglePass.onclick = () => {
    if (pass.type === "password") {
        pass.type = "text";
    } else {
        pass.type = "password";
    }
};