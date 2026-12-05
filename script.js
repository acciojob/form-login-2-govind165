
const form = document.getElementById("student");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const FirstName = document.getElementById("FirstName").value.trim();
    const LastName = document.getElementById("LastName").value.trim();
    const Email = document.getElementById("Email").value.trim();
    const PhoneNumber = document.getElementById("PhoneNumber").value.trim();

    if (!FirstName || !LastName || !Email || !PhoneNumber) {
        return;
    }

    alert(
        "First Name: " + FirstName + " " +
        "Last Name: " + LastName + " " +
        "Phone Number: " + PhoneNumber + " " +
        "Email ID: " + Email
    );
});
