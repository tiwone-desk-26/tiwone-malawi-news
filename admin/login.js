// Tiwone Malawi News - Admin Login

const SUPABASE_URL = "https://bxsqldtfkaxbnbpbhtkh.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable__kxPPvOR6XKAcTGRF9GnqA_oAodtzI5";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

loginForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    loginMessage.textContent = "Signing in...";

    const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: password
    });

    if (error) {
        loginMessage.textContent = error.message;
        loginMessage.style.color = "red";
        return;
    }

    loginMessage.textContent = "Login successful!";
    loginMessage.style.color = "green";

    window.location.href = "index.html";
});


// SHOW AND HIDE PASSWORD

const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", function() {

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.textContent = "Hide";
    } else {
        passwordInput.type = "password";
        togglePassword.textContent = "Show";
    }

});


// FORGOT PASSWORD FUNCTIONALITY

const forgotPassword = document.getElementById("forgotPassword");

forgotPassword.addEventListener("click", async function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();

    if (!email) {
        loginMessage.textContent = "Please enter your email address first.";
        loginMessage.style.color = "red";
        return;
    }

    loginMessage.textContent = "Sending password reset email...";

const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
    redirectTo: "https://tiwone-malawi-news.netlify.app/admin/reset-password.html"
});

    if (error) {
        loginMessage.textContent = error.message;
        loginMessage.style.color = "red";
        return;
    }

    loginMessage.textContent = "Password reset email sent. Please check your inbox.";
    loginMessage.style.color = "green";
});

