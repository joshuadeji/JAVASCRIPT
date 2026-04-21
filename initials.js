function getInitials() {
    let firstName = document.getElementById("fName").value.trim();
    let lastName = document.getElementById("lName").value.trim();

 
    if (firstName === "" || lastName === "") {
        document.getElementById("result").innerHTML = "Please enter both names";
        return;
    }

    let firstInitial = firstName[0].toUpperCase();
    let lastInitial = lastName[0].toUpperCase();

    let result = firstInitial + "." + lastInitial;

    document.getElementById("result").innerHTML = "Your initials are: " + result;
};