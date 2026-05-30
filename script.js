let contacts = JSON.parse(localStorage.getItem("contacts")) || [];
let editIndex = -1;

const form = document.getElementById("contactForm");
const contactsList = document.getElementById("contactsList");

function saveToLocalStorage() {
    localStorage.setItem("contacts", JSON.stringify(contacts));
}

function renderContacts() {
    contactsList.innerHTML = "";

    contacts.forEach((contact, index) => {
        const div = document.createElement("div");
        div.className = "contact";

        div.innerHTML = `
            <strong>${contact.firstName} ${contact.lastName}</strong><br>
            📞 ${contact.phone}<br>
            ✉️ ${contact.email}

            <div class="actions">
                <button onclick="editContact(${index})">Редагувати</button>
                <button onclick="deleteContact(${index})">Видалити</button>
            </div>
        `;

        contactsList.appendChild(div);
    });
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const contact = {
        firstName: document.getElementById("firstName").value,
        lastName: document.getElementById("lastName").value,
        phone: document.getElementById("phone").value,
        email: document.getElementById("email").value
    };

    if (editIndex === -1) {
        contacts.push(contact);
    } else {
        contacts[editIndex] = contact;
        editIndex = -1;
    }

    saveToLocalStorage();
    renderContacts();
    form.reset();
});

function deleteContact(index) {
    if (confirm("Видалити контакт?")) {
        contacts.splice(index, 1);
        saveToLocalStorage();
        renderContacts();
    }
}

function editContact(index) {
    const contact = contacts[index];

    document.getElementById("firstName").value = contact.firstName;
    document.getElementById("lastName").value = contact.lastName;
    document.getElementById("phone").value = contact.phone;
    document.getElementById("email").value = contact.email;

    editIndex = index;
}

renderContacts();