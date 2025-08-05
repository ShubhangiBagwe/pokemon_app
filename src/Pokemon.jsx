import React, { useEffect, useState } from 'react'
import "./index.css";
import PokemonCards from "./PokemonCards"

const Pokemon = () => {
    const [pokemon, setPokemon] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [search, setSearch] = useState("")

    const API = "https://pokeapi.co/api/v2/pokemon"

    console.log(pokemon, "pokemandsaa")
    const fetchPokemon = async () => {
        try {
            const res = await fetch(API)
            const data = await res.json(res)

            const detailedPokemonData = data.results.map(async (currPokemon) => {
                const res = await fetch(currPokemon.url)
                const data = await res.json(res)
                return data
            })

            const detailedResponses = await Promise.all(detailedPokemonData)
            setPokemon(detailedResponses)
            setLoading(false)
        } catch (error) {
            console.log(error)
            setLoading(false)
            setError(error)
        }
    }

    useEffect(() => {
        fetchPokemon()
    }, [])



    const searchData = pokemon.filter((curPokemon) =>
        curPokemon.name.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) {
        return (
            <div>Loading...</div>
        )
    }

    if (error) {
        return (
            <div>
                <h1>{error.message}</h1>
            </div>
        )
    }
    return (
        <>
            <section className="container">
                <header>
                    <h1>🔥 Pokemon Collection App</h1>
                </header>
                <div className='collections'>
                    <input
                        type='text'
                        placeholder=' 🔍 Discover pokemon'
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                     <button
                        className='pokemon-collection'
                        type='text'
                        placeholder='My Collection'
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    > 📚 My Collection (3)</button>
                </div>
                <div className='cards-section'>
                    <ul className='cards'>
                        {searchData.map((currPokemon) => {
                            return <PokemonCards key={currPokemon.id} pokemonData={currPokemon} />
                        })
                        }
                    </ul>
                </div>
            </section>
        </>
    )
}

export default Pokemon