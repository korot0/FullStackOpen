import axios from "axios";
const baseUrl = "http://localhost:3001/persons";

const getAll = () => axios.get(baseUrl).then((response) => response.data);

const add = (newPerson) =>
  axios.post(baseUrl, newPerson).then((response) => response.data);

const remove = (personId) =>
  axios.delete(`${baseUrl}/${personId}`).then((response) => response.data);

const update = (person, newNumber) =>
  axios
    .put(`${baseUrl}/${person.id}`, { ...person, number: newNumber })
    .then((response) => response.data);

export default { getAll, add, remove, update };
