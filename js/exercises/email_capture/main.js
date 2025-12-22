let form = document.getElementById("userForm");
let nameInput = document.getElementById("name");
let emailInput = document.getElementById("email");
let userList = document.getElementById("userList");
let errorDiv = document.getElementById("error");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let name = nameInput.value.trim();
    let email = emailInput.value.trim();

    if (name === "" || email === "") {
        showError("Please fill in all fields");
        return ;
    }

    addUser(name, email);
    clearForm();

});


function showError(message) {
    errorDiv.style.display = "block";
    errorDiv.innerText = message;

    setTimeout(function () {
        errorDiv.style.display = "none";
    }, 3000);

}

function addUser(name, email) {
    let li = document.createElement("li");
    li.innerText = name + " : " + email;
    userList.appendChild(li);
}

function clearForm() {
    nameInput.value = "";
    emailInput.value = "";
}