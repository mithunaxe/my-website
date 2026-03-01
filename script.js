const db = {
    "TN01AB1234": {
        owner: "Ramesh",
        insuranceExpiry: "2026-12-10",
        authorized: true,
        fines: 0,
        stolen: false
    },
    "TN10XY5678": {
        owner: "Suresh",
        insuranceExpiry: "2023-05-12",
        authorized: false,
        fines: 3,
        stolen: true
    }
};

function verify() {
    const num = document.getElementById("vehicle").value.toUpperCase();
    const card = document.getElementById("resultCard");

    if (!db[num]) {
        card.style.background = "#7f1d1d";
        card.innerHTML = "🚨 RECORD NOT FOUND";
        return;
    }

    const v = db[num];
    const today = new Date();
    const expiry = new Date(v.insuranceExpiry);

    let status =
        (expiry > today && v.authorized && !v.stolen)
        ? "CLEARED ✅"
        : "FLAGGED 🚨";

    card.style.background =
        status.includes("CLEARED")
        ? "#065f46"
        : "#7f1d1d";

    card.innerHTML = `
        <h2>${num}</h2>
        Owner: ${v.owner}<br>
        Insurance Expiry: ${v.insuranceExpiry}<br>
        Authorized: ${v.authorized ? "YES" : "NO"}<br>
        Pending Fines: ${v.fines}<br>
        Theft Status: ${v.stolen ? "STOLEN 🚨" : "CLEAR"}<br><br>
        <strong>${status}</strong>
    `;
}