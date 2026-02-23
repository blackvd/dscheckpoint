class Contact {
  constructor(name, phone) {
    this.name = name;
    this.phone = phone;
  }
}

class ContactNode {
  constructor(contact) {
    this.contact = contact;
    this.next = null;
    this.prev = null;
  }
}

class ContactList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.contactsByName = new Map();
  }

  addContact(name, phone) {
    const newContact = new Contact(name, phone);
    const newNode = new ContactNode(newContact);

    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
      this.contactsByName.set(name, newContact);
      return;
    }

    this.tail.next = newNode;
    newNode.prev = this.tail;
    this.tail = newNode;
    this.contactsByName.set(name, newContact);
  }

  findContactByName(name) {
    return this.contactsByName.get(name) || null;
  }

  naiveSubstringSearch(text, pattern) {
    if (pattern.length === 0) return true;
    if (pattern.length > text.length) return false;

    for (let i = 0; i <= text.length - pattern.length; i += 1) {
      let j = 0;

      while (j < pattern.length && text[i + j] === pattern[j]) {
        j += 1;
      }

      if (j === pattern.length) {
        return true;
      }
    }

    return false;
  }

  findContactsByKeyword(keyword) {
    if (!keyword) return [];

    const matches = [];
    const normalizedKeyword = keyword.toLowerCase();
    let current = this.head;

    while (current) {
      const normalizedName = current.contact.name.toLowerCase();

      if (this.naiveSubstringSearch(normalizedName, normalizedKeyword)) {
        matches.push(current.contact);
      }

      current = current.next;
    }

    return matches;
  }

  displayForward() {
    const contacts = [];
    let current = this.head;

    while (current) {
      contacts.push(current.contact);
      current = current.next;
    }

    return contacts;
  }

  displayBackward() {
    const contacts = [];
    let current = this.tail;

    while (current) {
      contacts.push(current.contact);
      current = current.prev;
    }

    return contacts;
  }
}

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const contactList = new ContactList();

function ask(question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => resolve(answer.trim()));
  });
}

function printContacts(contacts) {
  if (contacts.length === 0) {
    console.log("No contacts found.");
    return;
  }

  contacts.forEach((contact, index) => {
    console.log(`${index + 1}. ${contact.name} - ${contact.phone}`);
  });
}

function showMenu() {
  console.log("\nContact Manager");
  console.log("1. Add contact");
  console.log("2. Search by keyword (substring match)");
  console.log("3. Search by name (hash table)");
  console.log("4. Display all contacts (forward & backward)");
  console.log("5. Exit");
}

async function handleMenu() {
  let shouldExit = false;

  while (!shouldExit) {
    showMenu();
    const choice = await ask("Choose an option (1-5): ");

    switch (choice) {
      case "1": {
        const name = await ask("Enter name: ");
        const phone = await ask("Enter phone: ");

        if (!name || !phone) {
          console.log("Name and phone are required.");
          break;
        }

        contactList.addContact(name, phone);
        console.log("Contact added.");
        break;
      }
      case "2": {
        const keyword = await ask("Enter keyword: ");
        const matches = contactList.findContactsByKeyword(keyword);
        printContacts(matches);
        break;
      }
      case "3": {
        const name = await ask("Enter exact name: ");
        const contact = contactList.findContactByName(name);
        printContacts(contact ? [contact] : []);
        break;
      }
      case "4": {
        console.log("\nForward:");
        printContacts(contactList.displayForward());

        console.log("\nBackward:");
        printContacts(contactList.displayBackward());
        break;
      }
      case "5": {
        shouldExit = true;
        break;
      }
      default: {
        console.log("Invalid choice. Please enter a number from 1 to 5.");
      }
    }
  }

  rl.close();
}

handleMenu();
