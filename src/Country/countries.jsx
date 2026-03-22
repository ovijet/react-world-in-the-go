import { use } from "react";
import Country from "./Country";
const Countries = ({ countriesPromise }) => {
  let countriesUse = use(countriesPromise);
  let countries = countriesUse.countries;
  // console.log(countries);
  return (
    <div>
      <h1>ovi brand:{countries.length}</h1>

      <div className="grid">
        {countries.map((country) => (
          <Country key={country.ccn3.ccn3} country={country}></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
