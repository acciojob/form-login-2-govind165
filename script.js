//your JS code here. If required.
const form = document.getelementbyId("student");
 form.addEventListener("submit", function(e) {
 e.preventDefault();
	
            const FirstName = document.getElementById("FirstName").value.trim();

            const LastName = document.getElementById("LastName").value.trim();

            const Email = document.getElementById("Email").value.trim();

            const MobileNumber = document.getElementById("PhoneNumber").value.trim();

            if (!FirstName || !LastName || !Email || !PhoneNumber) {
                return;
            }
	        Alert(
				 "FirstName" + FirstName;
				 "LastName" + LastName;
				  "PhoneNumber" + PhoneNumber;
	               "Email" + Email;
			);
