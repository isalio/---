const modal = document.getElementById("modal-section");
const registerBtn = document.getElementById("register-btn")
const modalClose = document.getElementById("modalClose")

registerBtn.onclick = function() {
    modal.style.display = "block";
}

modalClose.onclick = function() {
    modal.style.display = "none";
}