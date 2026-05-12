if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "login.html";
}
/* Total Users */
const user = JSON.parse(localStorage.getItem("user"));

if (user) {
    document.getElementById("totalUsers").innerText = 1;
} else {
    document.getElementById("totalUsers").innerText = 0;
}

/* Total Alerts */
let alerts = JSON.parse(localStorage.getItem("alerts")) || [];

document.getElementById("totalAlerts").innerText = alerts.length;

/* Recent Alert */
if (alerts.length > 0) {
    const latest = alerts[alerts.length - 1];

    document.getElementById("recentAlert").innerHTML =
        latest.user + "<br>" +
        latest.time;
}
/* Alert Table */
const tableBody = document.getElementById("alertTableBody");

if (tableBody && alerts.length > 0) {

    alerts.forEach(function(alert) {

        const row = `
            <tr>
                <td>${alert.user}</td>
                <td>${alert.time}</td>
                <td>${alert.status}</td>
            </tr>
        `;

        tableBody.innerHTML += row;
    });
}