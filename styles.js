function signIn() {
    let id = document.getElementById("studentId").value;
    let phone = document.getElementById("phone").value;
    let laptop = document.getElementById("laptop").value;
    let received = document.getElementById("received").checked;

    if (!id || !phone || !laptop || !received) {
        alert("Please fill all fields and confirm laptop received.");
        return;
    }

    let time = new Date().toLocaleTimeString();
    let log = document.getElementById("log");

    log.innerHTML += `<p>🟢 IN | ID: ${id} | Phone: ${phone} | ${laptop} | Time: ${time}</p>`;
}

function signOut() {
    let id = document.getElementById("studentId").value;
    let returned = document.getElementById("returned").checked;

    if (!id || !returned) {
        alert("Enter ID and confirm laptop return.");
        return;
    }

    let time = new Date().toLocaleTimeString();
    let log = document.getElementById("log");

    log.innerHTML += `<p>🔴 OUT | ID: ${id} | Time: ${time}</p>`;
}