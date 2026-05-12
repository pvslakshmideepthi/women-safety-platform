if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "login.html";
}
const user = JSON.parse(localStorage.getItem("user"));

if (user) {
    document.getElementById("welcomeText").innerText =
        "Welcome, " + user.name;

    document.getElementById("profileInfo").innerHTML =
        "Name: " + user.name + "<br>" +
        "Email: " + user.email + "<br>" +
        "Phone: " + user.phone;
}

/* Logout */
function logout() {

    localStorage.removeItem("loggedIn");

    alert("Logged Out Successfully");

    window.location.href = "login.html";
}

/* SOS Alert */
function sendSOS() {
    document.getElementById("sirenSound").play();
    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(function(position) {

            let alerts = JSON.parse(localStorage.getItem("alerts")) || [];
            let contact = JSON.parse(localStorage.getItem("contact"));

            const newAlert = {
                user: user.name,
                time: new Date().toLocaleString(),
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
                status: "Emergency Sent"
            };

            alerts.push(newAlert);

            localStorage.setItem("alerts", JSON.stringify(alerts));

            let message = "SOS Alert Sent!\nLocation Shared Successfully.";

            if (contact) {
                message += "\nEmergency Contact Notified: " + contact.name;
            }

            alert(message);

            location.reload();

        });

    } else {
        alert("Geolocation not supported.");
    }
}

/* Alert Count */
let alerts = JSON.parse(localStorage.getItem("alerts")) || [];

if (alerts.length > 0) {

    const latest = alerts[alerts.length - 1];

    document.getElementById("alertCount").innerHTML =
        alerts.length + " Alert(s)<br><br>" +
        "Last Alert:<br>" +
        latest.time;

} else {

    document.getElementById("alertCount").innerText =
        "No alerts yet";
}
/* Save Emergency Contact */
function saveContact() {

    const name = document.getElementById("contactName").value;
    const phone = document.getElementById("contactPhone").value;

    const contact = {
        name: name,
        phone: phone
    };

    localStorage.setItem("contact", JSON.stringify(contact));

    document.getElementById("savedContact").innerHTML =
        "Saved: " + name + " (" + phone + ")";
}
/* Get Current Location */
function getLocation() {

    const locationText = document.getElementById("locationText");

    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(function(position) {

            locationText.innerHTML =
                "Latitude: " +
                position.coords.latitude.toFixed(4) +
                "<br>Longitude: " +
                position.coords.longitude.toFixed(4);

        });

    } else {

        locationText.innerHTML =
            "Location access not supported.";
    }
}

/* Auto Load Location */
getLocation();
/* Loader Hide */
window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    if (loader) {
        loader.style.display = "none";
    }
});