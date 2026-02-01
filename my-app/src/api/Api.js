import axios from "axios";

axios.defaults.baseURL = "http://localhost:3000/contacts";

export const getContactsList = async () => {
  const contacts = await axios.get("contacts");
  return contacts.data;
};
