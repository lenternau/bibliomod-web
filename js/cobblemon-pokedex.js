const listaPokemon = document.querySelector("#lista-pokemon");
const detallesPokemon = listaPokemon?.closest("details");
const busquedaPokemon = document.querySelector("#buscar-pokemon");
const estadoPokemon = document.querySelector("#estado-pokemon");

if (
  !(listaPokemon instanceof HTMLElement) ||
  !(detallesPokemon instanceof HTMLDetailsElement) ||
  !(busquedaPokemon instanceof HTMLInputElement) ||
  !(estadoPokemon instanceof HTMLElement)
) {
  throw new Error("No se pudo inicializar la lista de Pokémon.");
}

let especies = null;
let cargaEnCurso = false;

listaPokemon.replaceChildren();

function normalizarNombre(nombre) {
  return nombre.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es");
}

function crearTarjeta(especie) {
  const tarjeta = document.createElement("article");
  tarjeta.className = "criatura";

  const imagen = document.createElement("img");
  imagen.className = "imagen-mob";
  imagen.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${especie.id}.png`;
  imagen.alt = `Ilustración de ${especie.name}`;
  imagen.loading = "lazy";
  imagen.decoding = "async";

  const nombre = document.createElement("h4");
  nombre.textContent = especie.name;

  const numero = document.createElement("p");
  numero.className = "numero-pokemon";
  numero.textContent = `N.º ${String(especie.id).padStart(4, "0")}`;

  tarjeta.append(imagen, nombre, numero);
  return tarjeta;
}

function mostrarEspecies() {
  const consulta = normalizarNombre(busquedaPokemon.value.trim());
  const resultados = especies.filter((especie) => normalizarNombre(especie.name).includes(consulta));
  const fragmento = document.createDocumentFragment();

  for (const especie of resultados) {
    fragmento.append(crearTarjeta(especie));
  }

  listaPokemon.replaceChildren(fragmento);
  estadoPokemon.textContent = resultados.length
    ? `Mostrando ${resultados.length.toLocaleString("es")} de ${especies.length.toLocaleString("es")} Pokémon.`
    : "No se encontraron Pokémon con ese nombre.";
}

async function cargarEspecies() {
  if (especies || cargaEnCurso) {
    return;
  }

  cargaEnCurso = true;
  estadoPokemon.textContent = "Cargando lista de Pokémon…";

  try {
    const respuesta = await fetch("js/cobblemon-pokemon.json");
    if (!respuesta.ok) {
      throw new Error(`No se pudo cargar la lista (HTTP ${respuesta.status}).`);
    }

    const datos = await respuesta.json();
    if (
      !Array.isArray(datos) ||
      datos.some((especie) => !Number.isInteger(especie.id) || typeof especie.name !== "string" || !especie.name)
    ) {
      throw new Error("El archivo de especies contiene datos inválidos.");
    }

    especies = datos;
    mostrarEspecies();
  } catch (error) {
    estadoPokemon.textContent = "No se pudo cargar la lista de Pokémon. Inténtalo de nuevo más tarde.";
    console.error("Error al cargar la lista de Pokémon:", error);
  } finally {
    cargaEnCurso = false;
  }
}

detallesPokemon.addEventListener("toggle", () => {
  if (detallesPokemon.open) {
    cargarEspecies();
  }
});

busquedaPokemon.addEventListener("input", () => {
  if (especies) {
    mostrarEspecies();
  }
});
