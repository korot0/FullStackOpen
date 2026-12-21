import { useState, useEffect } from "react";
import contactsService from "./services/contacts";
import Notification from "./components/Notification";

const App = () => {
  const [persons, setPersons] = useState([]);
  const [newName, setNewName] = useState("");
  const [newNumber, setNewNumber] = useState("");
  const [filter, setFilter] = useState("");
  const [statusMessage, setStatusMessage] = useState(null);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    contactsService.getAll().then((initialContacts) => {
      setPersons(initialContacts);
    });
  }, []);

  const containsName = () => persons.some((person) => person.name === newName);

  const addPerson = (e) => {
    e.preventDefault();

    if (!containsName()) {
      const person = {
        name: newName,
        number: newNumber,
      };

      contactsService.add(person).then((returnedPerson) => {
        setPersons(persons.concat(returnedPerson));
        setNewName("");
        setNewNumber("");
        setStatusMessage(`Added ${person.name}`);
        setStatus("success");
        setTimeout(() => {
          setStatusMessage(null);
          setStatus(null);
        }, 3000);
      });
    } else {
      const person = persons.find((p) => p.name === newName);

      if (
        window.confirm(
          `${person.name} is already added to phonebook, replace the old number with a new one?`,
        )
      ) {
        contactsService
          .update(person, newNumber)
          .then((returnedPerson) => {
            const updatedPersons = persons.map((p) =>
              p.id === person.id ? { ...returnedPerson } : p,
            );
            setPersons(updatedPersons);
            setNewName("");
            setNewNumber("");
            setStatusMessage(`Updated ${person.name} number`);
            setStatus("success");
            setTimeout(() => {
              setStatusMessage(null);
              setStatus(null);
            }, 3000);
          })
          .catch(() => {
            setStatusMessage(
              `Information of ${person.name} has already been removed from server`,
            );
            setStatus("error");
            setTimeout(() => {
              setStatusMessage(null);
              setStatus(null);
            }, 3000);
          });
      }
    }
  };

  const remove = (person) => {
    if (window.confirm(`Delete ${person.name}`)) {
      contactsService.remove(person.id).then(() => {
        setPersons(persons.filter((p) => p.id !== person.id));
      });
    }
  };

  const peopleToShow = persons.filter((person) =>
    person.name.toLowerCase().includes(filter.toLowerCase()),
  );

  return (
    <>
      <h2>Phonebook</h2>
      <Notification message={statusMessage} status={status} />
      <Filter
        value={filter}
        onChange={(e) => {
          setFilter(e.target.value);
        }}
      />
      <h3>add a new</h3>
      <PersonForm
        onSubmit={addPerson}
        newName={newName}
        newNumber={newNumber}
        onNameChange={(e) => {
          setNewName(e.target.value);
        }}
        onNumberChange={(e) => {
          setNewNumber(e.target.value);
        }}
      />
      <h3>Numbers</h3>
      <Persons peopleToShow={peopleToShow} remove={remove} />
    </>
  );
};

const Persons = ({ peopleToShow, remove }) => {
  return (
    <>
      {peopleToShow.map((person) => (
        <Person
          key={person.id}
          person={person}
          onClick={() => remove(person)}
        />
      ))}
    </>
  );
};

const Person = ({ person, onClick }) => (
  <div>
    {person.name} {person.number} <DeleteBtn onClick={onClick} />
  </div>
);

const DeleteBtn = ({ onClick }) => <button onClick={onClick}>remove</button>;

const PersonForm = ({
  onSubmit,
  newName,
  newNumber,
  onNameChange,
  onNumberChange,
}) => {
  return (
    <form onSubmit={onSubmit}>
      <div>
        name: <input value={newName} onChange={onNameChange} />
      </div>
      <div>
        number: <input value={newNumber} onChange={onNumberChange} />
      </div>
      <div>
        <button type="submit">add</button>
      </div>
    </form>
  );
};

const Filter = ({ value, onChange }) => {
  return (
    <>
      filter shown with <input value={value} onChange={onChange} />
    </>
  );
};

export default App;
