class Contact {
  constructor(public name: string, public phone: string) {}
}

class ContactBook {
  private contacts: Contact[] = [];

  add(contact: Contact): void {
    this.contacts.push(contact);
    console.log(`Contacto ${contact.name} agregado.`);
  }

  list(): void {
    console.log("Lista de contactos:");
    this.contacts.forEach(c => console.log(`${c.name}: ${c.phone}`));
  }

  remove(name: string): void {
    this.contacts = this.contacts.filter(c => c.name !== name);
    console.log(`Contacto ${name} eliminado.`);
  }
}

// Ejemplo
const agenda = new ContactBook();
agenda.add(new Contact("Matías", "3001234567"));
agenda.add(new Contact("Laura", "3109876543"));
agenda.list();
agenda.remove("Laura");
agenda.list();