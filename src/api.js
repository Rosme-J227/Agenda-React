export const API_URL = "http://www.raydelto.org/agenda.php";

export async function getContacts() {
  const response = await fetch(API_URL);
  return response.json();
}

export async function addContact(contact) {
  const response = await fetch(API_URL, {
    method: "POST",
    body: JSON.stringify(contact),
    headers: { "Content-Type": "application/json" }
  });
  return response.json();
}
