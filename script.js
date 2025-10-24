class Contact {
    database = {};

    saveData() {
        if (this.database) {
            localStorage.setItem("database", JSON.stringify(this.database));
        }
    }

    getData() {
        this.database = JSON.parse(localStorage.getItem("database")) || {};
        this.displayContacts();
    }

    addContact() {
        this.name = contactName.value;
        this.phone = contactPhone.value;
        this.email = contactEmail.value;

        if (this.name === "" || this.phone === "" || this.email === "") {
            alert("Please fill all details");
        } else {
            this.database[this.name] = {
                name: this.name,
                phone: this.phone,
                email: this.email
            };

            this.saveData();
            alert("Added Successfully");
            this.displayContacts();
        }
    }

    displayContacts() {
        contactList.innerHTML = "";

        for (id in this.database) {
            this.contact = this.database[id];
            contactList.innerHTML += `
            <div class="card">
                <div class="cards">
                  <h2>${this.contact.name}</h2>
                  <p>${this.contact.phone}</p>
                  <p>${this.contact.email}</p>
                  <button class="editBtn" onclick="obj.editContact('${id}')">Edit</button>
                  <button class="deleteBtn" onclick="obj.deleteContact('${id}')">Delete</button>
                </div>
            </div>
            `;
        }
    }

    editContact(id) {
        this.contact = this.database[id];
        contactName.value = this.contact.name;
        contactPhone.value = this.contact.phone;
        contactEmail.value = this.contact.email;
    }

    deleteContact(id) {
        delete this.database[id];
        this.saveData();
        this.displayContacts();
    }
}

const obj = new Contact();
obj.getData();
