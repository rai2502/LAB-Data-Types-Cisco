let contacts = [{
    name: "Maxwell Wright",
    phone: "(0191) 719 6495",
    email: "Curabitur.egestas.nunc@nonummyac.co.uk"
}, {
    name: "Raja Villarreal",
    phone: "0866 398 2895",
    email: "posuere.vulputate@sed.com"
}, {
    name: "Helen Richards",
    phone: "0800 1111",
    email: "libero@convallis.edu"
}];

// Adicionando novo contato
contacts.push({
    name: "Maisie Haley",
    phone: "0913 531 3030",
    email: "risus.Quisque@urna.ca"
});

// Primeiro contato
let first = contacts[0];
document.getElementById("firstContact").textContent =
    `${first.name} / ${first.phone} / ${first.email}`;

// Último contato
let lastIndex = contacts.length - 1;
let last = contacts[lastIndex];
document.getElementById("lastContact").textContent =
    `${last.name} / ${last.phone} / ${last.email}`;

// Mostrar todos os contatos
let allContactsDiv = document.getElementById("allContacts");

contacts.forEach(contact => {
    let div = document.createElement("div");
    div.className = "contact";
    div.textContent = `${contact.name} / ${contact.phone} / ${contact.email}`;
    allContactsDiv.appendChild(div);
});

// Interação ao clicar no contato
document.querySelectorAll(".contact").forEach(card => {
    card.addEventListener("click", () => {
        alert(card.textContent);
    });
});