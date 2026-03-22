import { useState } from "react";
import "./country.css";
const Country = ({ country }) => {
  // console.log(country);

  let [visited, setVisited] = useState(false);

  let handleVisited = () => {
    // setVisited(visited ? false : true);

    setVisited(!visited);
  };

  return (
    <>
      <div className={`country ${visited && "country-visited"}`}>
        <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
        <h3>name:{country.name.common}</h3>
        <p>population:{country.population.population}</p>
        <p>
          Area:{country.area.area}
          {country.area.area > 300000 ? " big country" : "small country"}{" "}
        </p>
        <button onClick={handleVisited}>
          {visited ? "visited" : "not Visited"}
        </button>
      </div>
    </>
  );
};

export default Country;
