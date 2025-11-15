import { useState } from "react";

import Header from "./Components/Header.jsx";
import Slider from "./Components/Slider.jsx";
import ProductionHouse from "./Components/ProductionHouse.jsx";
import GenreMovieList from "./Components/GenreMovieList.jsx";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>

      <Header />

      <Slider />

      <ProductionHouse />

      <GenreMovieList/>

    </div>
  );
}

export default App;
