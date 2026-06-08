// Interface para tipar apenas os dados utilizados da PokéAPI
interface Pokemon {
  name: string;
  height: number;
  weight: number;
  types: {
    type: {
      name: string;
    };
  }[];
}

// Obtém o nome ou ID passado pelo terminal
const pokemonInput = process.argv[2];

// Verifica se o usuário informou um argumento
if (!pokemonInput) {
  console.log("❌ Informe o nome ou ID de um Pokémon.");
  process.exit(1);
}

// A partir daqui o TypeScript sabe que existe um valor válido
const pokemonIdOrName: string = pokemonInput;

// Função principal
async function buscarPokemon(): Promise<void> {
  try {
    // Faz a requisição para a PokéAPI
    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${pokemonIdOrName.toLowerCase()}`
    );

    // Caso o Pokémon não exista
    if (response.status === 404) {
      console.log("❌ Pokémon não encontrado!");
      return;
    }

    const pokemon: Pokemon = await response.json();

    // Capitaliza a primeira letra do nome
    const nome =
      pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);

    // A API retorna altura em decímetros
    const altura = pokemon.height / 10;

    // A API retorna peso em hectogramas
    const peso = pokemon.weight / 10;

    // Extrai e formata os tipos
    const tipos = pokemon.types
      .map(
        (t) =>
          t.type.name.charAt(0).toUpperCase() +
          t.type.name.slice(1)
      )
      .join(", ");

    // Exibe o resultado
    console.log(`${nome} – ${altura} m – ${peso} kg – ${tipos}`);
  } catch {
    console.log("⚠️ Erro de rede. Tente novamente.");
  }
}

// Executa a função
buscarPokemon();