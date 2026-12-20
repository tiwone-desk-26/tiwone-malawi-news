
// Tiwone Malawi News - Admin Page Protection

const SUPABASE_URL = "https://bxsqldtfkaxbnbpbhtkh.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable__kxPPvOR6XKAcTGRF9GnqA_oAodtzI5";


const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);
const ADMIN_EMAIL = "noelchameta@gmail.com";

// Check whether an administrator is logged in

async function checkAdminLogin() {
    const { data, error } = await supabaseClient.auth.getSession();

    if (
        error ||
        !data.session ||
        data.session.user.email.toLowerCase() !== ADMIN_EMAIL.toLowerCase()
    ) {
        await supabaseClient.auth.signOut();
        window.location.href = "login.html";
    }
}


// Run the login check
checkAdminLogin();

// LOGOUT FUNCTIONALITY

const logoutButton = document.querySelector(".logout");

if (logoutButton) {
    logoutButton.addEventListener("click", async function(event) {
        event.preventDefault();

        const confirmLogout = confirm("Are you sure you want to logout?");

        if (!confirmLogout) {
            return;
        }

        const { error } = await supabaseClient.auth.signOut();

        if (error) {
            alert("Logout failed. Please try again.");
            return;
        }

        window.location.href = "login.html";
    });
}
