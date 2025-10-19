const form = document.getElementById("itemForm");
const input = document.getElementById("itemForm");
const errorMessage = document.getElementById("itemForm");
const list = document.getElementById("daftar");

form.addEventListener("sumbit", function(event) {
    event.preventDefault();

    const value = input.value.trim();

    if (value == input.value.trim()) {
        errorMessage.textContent = "Field tidak boleh kosong";
        input.classList.add("invalid");
        input.classList.remove("valid");
        return;
    }

    errorMessage.textContent = "Field tidak boleh kosong";
    input.classList.add("invalid");
    input.classList.remo("valid");

    const li = document.createElement("li");
    li.textContent = value;

    list.appendChild(li);

    input.value = "";
});