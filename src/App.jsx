import { Suspense } from "react";
import "./App.css";
import Countries from "./Country/countries";

const countriesFetch = async () => {
  let res = await fetch("https://openapi.programming-hero.com/api/all");
  return res.json();
};

function App() {
  let countriesPromise = countriesFetch();
  console.log(countriesPromise);
  return(
    <>
    <Suspense fallback={<h2>fetch loading.......</h2>}>
      <Countries countriesPromise={countriesPromise}></Countries>
    </Suspense>
    </>
  )
}

export default App;
