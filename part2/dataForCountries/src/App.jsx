import { useState, useEffect } from "react";
import countriesService from "./components/countries";

const App = () => {
  const [countries, setCountries] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [matchingCountries, setMatchingCountries] = useState([]);

  useEffect(() => {
    countriesService.getAll().then((countries) => {
      setCountries(countries);
    });
  }, []);

  const countriesToShow = countries.filter((country) =>
    country.name.common.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const addCountries = () => {
    setMatchingCountries(countriesToShow);
  };

  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          addCountries();
        }}
      >
        <div>
          find countries{" "}
          <input
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
            }}
          />
        </div>
      </form>
      <CountriesSearchResults countries={matchingCountries} />
    </>
  );
};

const CountriesSearchResults = ({ countries }) => {
  const countriesLength = countries.length;

  if (countriesLength === 1) {
    return <CountryDetails country={countries[0]} />;
  } else if (countriesLength <= 10) {
    return <CountryList countries={countries} />;
  } else {
    return <div>Too many matches, specify another filter</div>;
  }
};

const CountryDetails = ({ country }) => {
  return (
    <div>
      <h1>{country.name.common}</h1>
      <div>
        {country.capital.length === 1 ? "Capital: " : "Capitals: "}
        {country.capital.join(", ")}
      </div>
      <div>{`Area: ${country.area}`}</div>
      <h2>Languages</h2>
      <ul>
        {Object.values(country.languages).map((language, index) => (
          <li key={index}>{language}</li>
        ))}
      </ul>
      <img src={country.flags.png} />
    </div>
  );
};

const CountryList = ({ countries }) => {
  return (
    <div>
      {countries.map((country) => (
        <div key={country.cca2}>{country.name.common}</div>
      ))}
    </div>
  );
};

export default App;
