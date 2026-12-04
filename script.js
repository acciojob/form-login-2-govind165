//your JS code here. If required.
const form = document.getelementbyId("student");
 form.addEventListener("submit", function(e) {
 e.preventDefault();
	
            const FirstName = document.getElementById("FirstName").value.trim();

            const LastName = document.getElementById("LastName").value.trim();

            const Email = document.getElementById("Email").value.trim();

            const MobileNumber = document.getElementById("MobileNumber").value.trim();

            if (!FirstName || !LastName || !Email || !MobileNumber) {
                return;
            }
	        Alert(
				 FirstName,LastName,MobileNumber,Email
			);
