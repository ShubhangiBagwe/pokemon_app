
const PokemonCards = ({ pokemonData }) => {
  return (
    <li className="pokemon-card">
      <figure>
        <img
          src={pokemonData.sprites.other.dream_world.front_default}
          alt={pokemonData.name}
          className="pokemon-image"
        />
      </figure>

      <h1 className="pokemon-name">{pokemonData.name}</h1>
      <div className="pokemon-highlight">
        <p>
          {" "}
          {pokemonData.types.map((curType, index) => {
            const typeName = curType.type.name;
            const colorMap = {
              fire: "red",
              water: "skyblue",
              grass: "green",
              flying: "gray",
              electric: "gold",
              psychic: "purple",
              ice: "lightblue",
              rock: "brown",
              ground: "sienna",
              bug: "olive",
              poison: "violet",
              normal: "black",
            };

            return (
              <span key={index} style={{ background: colorMap[typeName] || "black" }}>
                {typeName}
                {index < pokemonData.types.length - 1 ? ", " : ""}
              </span>
            );
          })}
        </p>

      </div>

      <div className="grid-three-cols">
        <div className="pokemon-info">
          <p>{pokemonData.stats[0].base_stat}</p>
          <span> HP</span>
        </div>
        <div className="pokemon-info">
          <p>{pokemonData.stats[1].base_stat}</p>
          <span>Attack</span>
        </div>
        <div className="pokemon-info">
          <p>{pokemonData.stats[1].base_stat}</p>
          <span> Defense </span>
        </div>
      </div>
    </li>
  )
}

export default PokemonCards