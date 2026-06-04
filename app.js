document.addEventListener("DOMContentLoaded", () => {

    const profileForm = document.getElementById("profileForm");

    if(profileForm){

        profileForm.addEventListener("submit", function(e){

            e.preventDefault();

            const profile = {
                name: document.getElementById("name").value,
                age: document.getElementById("age").value,
                bloodGroup: document.getElementById("bloodGroup").value,
                allergies: document.getElementById("allergies").value,
                conditions: document.getElementById("conditions").value,
                medications: document.getElementById("medications").value,
                contactName: document.getElementById("contactName").value,
                contactNumber: document.getElementById("contactNumber").value
            };

            localStorage.setItem(
                "lifevaultProfile",
                JSON.stringify(profile)
            );

            const qrContainer =
            document.getElementById("qrcode");

            qrContainer.innerHTML = "";

            new QRCode(qrContainer,{
                text:"emergency.html",
                width:200,
                height:200
            });

            alert("Profile Saved & QR Generated!");

        });

    }

});