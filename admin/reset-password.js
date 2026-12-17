
// TIWONE MALAWI NEWS - PASSWORD RESET

const SUPABASE_URL = "https://bxsqldtfkaxbnbpbhtkh.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "YOUR_EXISTING_PUBLISHABLE_KEY";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

const resetPasswordForm = document.getElementById("resetPasswordForm");
const resetMessage = document.getElementById("resetMessage");

resetPasswordForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const newPassword = document.getElementById("newPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (newPassword !== confirmPassword) {
        resetMessage.textContent = "Passwords do not match.";
        resetMessage.style.color = "red";
        return;
    }

    resetMessage.textContent = "Updating password...";

    const { error } = await supabaseClient.auth.updateUser({
        password: newPassword
    });

    if (error) {
        resetMessage.textContent = error.message;
        resetMessage.style.color = "red";
        return;
    }

    resetMessage.textContent = "Password updated successfully!";
    resetMessage.style.color = "green";

    resetPasswordForm.reset();

    setTimeout(function() {
        window.location.href = "login.html";
    }, 2000);
});
