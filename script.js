document
.getElementById("contactForm")
.addEventListener("submit", function(e){

e.preventDefault();

let name =
document.getElementById("name").value;

let email =
document.getElementById("email").value;

let phone =
document.getElementById("phone").value;

let message =
document.getElementById("message").value;

if(
name==="" ||email==="" ||phone==="" ||message==="")
{
alert("Please fill all fields");
return;
}

let emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email))
    {
    alert("Enter valid email");
    return;
    }
let phonePattern =
    /^[0-9]{10}$/;

    if(!phonePattern.test(phone)){
        alert("Please enter a valid 10-digit phone number.");
        return;
    }
alert("Form submitted successfully!");

});