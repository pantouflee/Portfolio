function afficherContact() {
    const contact = document.getElementById("contact");
    if (contact.style.display == "block") {
        contact.style.display = "none";
    } 
    else {
        contact.style.display = "block";
    }
}