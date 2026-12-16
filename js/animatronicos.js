const listaFnaf = document.querySelector(".lista-fnaf");

if (listaFnaf) {
  const detallesFicha = listaFnaf.closest("details");
  const apiUrl = "https://fnafmw.wiki/w/api.php";
  const wikiListaUrl = "https://fnafmw.wiki/Animatronics";
  const fandomApiUrl = "https://multiverse-custom-night.fandom.com/api.php";
  const imagenSinDatos = "img/imagen-no-disponible.svg";
  const datosPorTitulo = new Map();
  const datosPrimariosPorTitulo = new Set();
  const datosFandomPorTitulo = new Map();
  const datosFandomProcesadosPorTitulo = new Set();
  const nombresConArticulo = new Set([
    "Freddy Fazbear",
    "Bonnie the Rabbit",
    "Chica the Chicken",
    "Foxy the Pirate Fox",
    "Yellow Bear",
    "Endo-01",
    "Sparky",
    "Classic Monty",
    "Bub",
    "Toy Freddy",
    "Toy Bonnie",
    "Toy Chica",
    "Toy Foxy",
    "Mangle",
    "The Puppet (Marionette)",
    "Balloon Boy (BB)",
    "JJ",
    "Endo-02",
    "Withered Freddy",
    "Withered Bonnie",
    "Withered Chica",
    "Withered Foxy",
    "Withered Golden Freddy",
    "Shadow Bonnie",
    "Withered Shadow Freddy",
    "Retro Freddy",
    "Springtrap",
    "Phantom Freddy",
    "Phantom Chica",
    "Phantom Foxy",
    "Phantom Balloon Boy",
    "Phantom Puppet",
    "Phantom Mangle",
    "Stage-01 Fredbear",
    "Shadow Freddy",
    "Nightmare Freddy",
    "Nightmare Bonnie",
    "Nightmare Chica",
    "Nightmare Foxy",
    "Nightmare Fredbear",
    "Nightmare",
    "Freddles",
    "Fredbear",
    "Springbonnie",
    "Springlock Endos",
    "Circus Baby",
    "Ballora",
    "Funtime Freddy",
    "Funtime Foxy",
    "Ennard",
    "Minireena",
    "Lolbit",
    "Molten Freddy",
    "Scraptrap",
    "Glamrock Freddy",
    "Roxanne Wolf",
    "Candy the Cat",
    "Popgoes the Weasel",
  ].map(claveTitulo));
  let mapaTitulosWikiPromise = null;

  function claveTitulo(titulo) {
    return titulo.replace(/_/g, " ").replace(/\s+/g, " ").trim().toLowerCase();
  }

  const descripcionesEspanol = new Map([
    ["Freddy Fazbear", "Freddy Fazbear es un oso animatrónico y el antagonista principal de la franquicia Five Nights at Freddy's. Es la mascota de Freddy Fazbear's Pizza y da nombre al juego."],
    ["Bonnie the Rabbit", "Bonnie es un conejo animatrónico y uno de los antagonistas de la franquicia Five Nights at Freddy's. Toca la guitarra en la banda y forma parte del elenco principal."],
    ["Chica the Chicken", "Chica es una gallina animatrónica y una de las antagonistas de la serie Five Nights at Freddy's."],
    ["Foxy the Pirate Fox", "Foxy es un zorro animatrónico y uno de los antagonistas de la franquicia Five Nights at Freddy's."],
    ["Yellow Bear", "«¡SOY YO!». Golden Freddy es un oso animatrónico y un antagonista oculto de la franquicia Five Nights at Freddy's."],
    ["Endo-01", "Endo-01 es el endoesqueleto base de los animatrónicos del primer juego de Five Nights at Freddy's."],
    ["Sparky", "Sparky el Perro es un perro animatrónico creado originalmente por fans como un engaño relacionado con el primer juego de Five Nights at Freddy's."],
    ["Classic Monty", "Montgomery Gator es un animatrónico creado por la empresa M.C.M., adquirida más tarde por Fazbear Entertainment. Formó parte de la banda original junto a Fredbear, Spring Bonnie y Bub, pero fue descartado en el último momento. Más adelante se reincorporó a la banda como Glamrock en FNAF: Security Breach."],
    ["Bub", "Sin datos"],
    ["Toy Freddy", "Toy Freddy Fazbear es un oso animatrónico y uno de los antagonistas de la serie Five Nights at Freddy's."],
    ["Toy Bonnie", "Toy Bonnie es un conejo animatrónico y uno de los antagonistas de la serie Five Nights at Freddy's."],
    ["Toy Chica", "«¿No te cansas de morir, verdad?». Toy Chica es una gallina animatrónica y una de las antagonistas de la serie Five Nights at Freddy's."],
    ["Toy Foxy", "Toy Foxy es un animatrónico con diseño de juguete presentado en el mod de Minecraft Five Nights at Freddy's: Management Wanted. Se parece tanto a Mangle como a Funtime Foxy."],
    ["Mangle", "«No te preocupes, pronto te verás como yo... ¡PRECIOSA!». Mangle es un zorro animatrónico averiado y uno de los antagonistas principales de Five Nights at Freddy's 2."],
    ["The Puppet (Marionette)", "The Puppet es un animatrónico humanoide y uno de los antagonistas de la serie Five Nights at Freddy's."],
    ["Balloon Boy (BB)", "«¿Hola? ¿Hola? ¡Ja, ja, ja!»."],
    ["JJ", "JJ es una animatrónica humanoide y una de las antagonistas de la serie Five Nights at Freddy's."],
    ["Endo-02", "«No tan lindo, pero igual de útil»."],
    ["Withered Freddy", "Withered Freddy es una de las principales amenazas de FNAF 2."],
    ["Withered Bonnie", "Withered Bonnie es una de las principales amenazas de FNAF 2."],
    ["Withered Chica", "«¡Yo fui la primera! Lo he visto todo». Withered Chica es una antagonista de Five Nights at Freddy's. Aparece durante la reapertura de Freddy Fazbear's Pizza en 1987 y representa una versión antigua y desmantelada de Chica. También aparece en títulos posteriores, como personaje jugable en FNAF World y en Five Nights at Freddy's: Help Wanted."],
    ["Withered Foxy", "Withered Foxy es un zorro animatrónico y uno de los antagonistas de la serie Five Nights at Freddy's. Solo aparece en centros de distribución abandonados, donde se puede capturar con una manivela."],
    ["Withered Golden Freddy", "Withered Golden Freddy es un antagonista importante de FNAF 2. Aparece por primera vez en la sexta noche y luego se puede seleccionar en el modo de noche personalizada."],
    ["Shadow Bonnie", "Sin datos"],
    ["Withered Shadow Freddy", "Para ver a Shadow Freddy en esta wiki, selecciona su nombre (Management Wanted)."],
    ["Retro Freddy", "Sin datos"],
    ["Springtrap", "«Pero tengo una sorpresa aún mejor para ti, ¡y no te lo vas a creer! Encontramos uno. Uno de verdad»."],
    ["Phantom Freddy", "Phantom Freddy es la alucinación de una versión quemada de Withered Golden Freddy, la mascota de Fredbear's Family Diner."],
    ["Phantom Chica", "Phantom Chica es una antagonista secundaria de FNAF 3."],
    ["Phantom Foxy", "Phantom Foxy es un antagonista secundario de FNAF 3 y una versión quemada de su contraparte deteriorada."],
    ["Phantom Balloon Boy", "Phantom Balloon Boy es la alucinación de una versión vieja, descolorida y chamuscada de Balloon Boy, procedente de Freddy Fazbear's Pizza."],
    ["Phantom Puppet", "Phantom Puppet es una versión fantasmal y chamuscada de The Puppet. Aparece como una figura descolorida y quemada de Freddy Fazbear's Pizza."],
    ["Phantom Mangle", "Phantom Mangle es una versión chamuscada de Mangle, de Five Nights at Freddy's 2."],
    ["Stage-01 Fredbear", "Stage-01 Fredbear es la apariencia de Fredbear en el minijuego Stage 01 de FNAF 3."],
    ["Shadow Freddy", "Shadow Freddy es una versión fantasmal de Withered Golden Freddy, de Five Nights at Freddy's 2. Aparece como una figura oscura y distorsionada en los minijuegos de final de noche."],
    ["Nightmare Freddy", "«Me han dado un cuerpo para atormentarte»."],
    ["Nightmare Bonnie", "Nightmare Bonnie es una versión de pesadilla de Bonnie y un antagonista de Five Nights at Freddy's 4."],
    ["Nightmare Chica", "Nightmare Chica es una versión retorcida de Chica y una antagonista del cuarto juego de Five Nights at Freddy's."],
    ["Nightmare Foxy", "«Fuera de servicio desde FNAF 1». —FNAF World."],
    ["Nightmare Fredbear", "«Sabemos quiénes son nuestros amigos, y tú no eres uno de ellos»."],
    ["Nightmare", "«NO TE LIBRARÁS. NO TE SALVARÁN». Nightmare es un oso animatrónico parecido a una versión distorsionada de Nightbear en Management Wanted."],
    ["Freddles", "Los Freddles son pequeños osos animatrónicos parecidos a Nightmare Freddy y antagonistas de la serie Five Nights at Freddy's."],
    ["Fredbear", "Sin datos"],
    ["Springbonnie", "Spring Bonnie es un animatrónico y un personaje de fondo de la serie Five Nights at Freddy's. Toca el banjo junto a Fredbear en el dúo de Fredbear's Family Diner. Se puede comprar en el catálogo por $3200."],
    ["Springlock Endos", "Sin datos"],
    ["Circus Baby", "Circus Baby es un animatrónico Funtime y la mascota de Circus Baby's Entertainment and Rental."],
    ["Ballora", "Ballora es uno de los animatrónicos Funtime, presentado en la quinta entrega de la serie, Five Nights at Freddy's: Sister Location."],
    ["Funtime Freddy", "Funtime Freddy es un antagonista importante de FNAF: Sister Location."],
    ["Funtime Foxy", "Funtime Foxy es un animatrónico Funtime que aparece en la quinta entrega de la franquicia, Five Nights at Freddy's: Sister Location."],
    ["Ennard", "Ennard es el antagonista principal de FNAF: Sister Location. Es una amalgama de los animatrónicos Funtime, liderada por Circus Baby. Atrae a Michael Afton a la sala de extracción para usar su cuerpo como disfraz."],
    ["Minireena", "Minireena es una pequeña animatrónica bailarina que acompaña a Ballora en Five Nights at Freddy's: Sister Location. Se añadió junto con Ballora a FNAF AR durante el evento Dark Circus, a finales de agosto de 2020."],
    ["Lolbit", "Lolbit es un cambio de color de Funtime Foxy y una variación Funtime de su forma original. Aparece como un secreto en Sister Location y luego se convierte en una amenaza secundaria en la noche personalizada."],
    ["Molten Freddy", "Molten Freddy es lo que queda de Ennard después de que Funtime Freddy tomara el control durante los eventos de Freddy Fazbear's Pizzeria Simulator."],
    ["Scraptrap", "Scraptrap, anteriormente conocido como William Afton, es uno de los antagonistas principales de Freddy Fazbear's Pizzeria Simulator. Sobrevivió al incendio de FNAF 3 y encontró un traje nuevo para continuar durante los eventos de FFPS."],
    ["Glamrock Freddy", "«¡Así se hace, superestrella! Sabía que podías lograrlo». —Glamrock Freddy, Security Breach. Glamrock Freddy es un oso animatrónico y una mascota de la serie Five Nights at Freddy's."],
    ["Roxanne Wolf", "Roxanne Wolf es una de las antagonistas secundarias de FNAF: Security Breach."],
    ["Candy the Cat", "Candy the Cat es un gato animatrónico y el antagonista principal de la serie Five Nights at Candy's."],
    ["Popgoes the Weasel", "Popgoes the Weasel es una comadreja animatrónica y el antagonista principal de la serie POPGOES. Es la mascota de The Popgoes Pizzeria y da nombre al juego."],
  ].map(([titulo, descripcion]) => [claveTitulo(titulo), descripcion]));

  for (const grupo of Array.from(listaFnaf.querySelectorAll(":scope > details.criatura"))) {
    for (const elemento of Array.from(grupo.querySelectorAll(":scope > ul > li"))) {
      if (!nombresConArticulo.has(claveTitulo(elemento.textContent))) {
        elemento.remove();
      }
    }

    if (grupo.querySelectorAll(":scope > ul > li").length === 0) {
      grupo.remove();
    }
  }

  function obtenerMapaTitulosWiki() {
    if (!mapaTitulosWikiPromise) {
      const parametros = new URLSearchParams({
        action: "parse",
        page: "Animatronics",
        prop: "text",
        format: "json",
        origin: "*",
      });

      mapaTitulosWikiPromise = fetch(`${apiUrl}?${parametros.toString()}`)
        .then((respuesta) => {
          if (!respuesta.ok) {
            throw new Error(`La wiki respondió con HTTP ${respuesta.status}.`);
          }

          return respuesta.json();
        })
        .then((resultado) => {
          const html = resultado.parse?.text?.["*"];

          if (!html) {
            throw new Error("La respuesta de la wiki no contiene la lista de animatrónicos.");
          }

          const documento = new DOMParser().parseFromString(html, "text/html");
          const contenido = documento.querySelector(".mw-parser-output");

          if (!contenido) {
            throw new Error("No se encontró la lista de animatrónicos en la wiki.");
          }

          const mapa = new Map();

          for (const encabezado of contenido.querySelectorAll(".mw-heading2")) {
            const tituloEncabezado = encabezado.querySelector("h2");

            if (tituloEncabezado?.id === "mw-toc-heading" || tituloEncabezado?.textContent.trim() === "Contents") {
              continue;
            }

            let hermano = encabezado.nextElementSibling;

            while (hermano && !hermano.classList.contains("mw-heading2")) {
              if (hermano.tagName === "UL") {
                for (const elemento of hermano.querySelectorAll(":scope > li")) {
                  const enlace = elemento.querySelector('a[href^="/"]');

                  if (!enlace) {
                    continue;
                  }

                  const url = new URL(enlace.getAttribute("href"), wikiListaUrl);

                  if (url.origin !== "https://fnafmw.wiki" || url.searchParams.has("redlink")) {
                    continue;
                  }

                  const tituloPagina = decodeURIComponent(url.pathname.slice(1)).replace(/_/g, " ");
                  mapa.set(claveTitulo(elemento.textContent), tituloPagina);
                }
              }

              hermano = hermano.nextElementSibling;
            }
          }

          if (mapa.size === 0) {
            throw new Error("La lista de la wiki no contiene títulos de artículos.");
          }

          return mapa;
        })
        .catch((error) => {
          mapaTitulosWikiPromise = null;
          throw error;
        });
    }

    return mapaTitulosWikiPromise;
  }

  function datosDePaginaFandom(pagina) {
    const urlImagen = pagina.thumbnail?.source;
    const wikitexto = obtenerTextoRevision(pagina);

    return {
      titulo: pagina.title,
      imagen: urlImagen && tituloSeguroDeImagen(urlImagen) ? urlImagen : null,
      descripcion: wikitexto ? descripcionDesdeWikitexto(wikitexto) : null,
      fuentes: [{
        url: `https://multiverse-custom-night.fandom.com/wiki/${encodeURIComponent(pagina.title.replace(/ /g, "_"))}`,
        etiqueta: "Multiverse Custom Night Wiki",
      }],
    };
  }

  async function cargarLoteFandom(fichas) {
    const parametros = new URLSearchParams({
      action: "query",
      titles: fichas.map((ficha) => ficha.titulo).join("|"),
      prop: "pageimages|revisions",
      redirects: "1",
      rvprop: "content",
      rvsection: "0",
      rvslots: "main",
      piprop: "thumbnail",
      pithumbsize: "360",
      format: "json",
      origin: "*",
    });
    const respuesta = await fetch(`${fandomApiUrl}?${parametros.toString()}`);

    if (!respuesta.ok) {
      throw new Error(`La wiki complementaria respondió con HTTP ${respuesta.status}.`);
    }

    const resultado = await respuesta.json();
    const paginas = resultado.query?.pages;

    if (!paginas) {
      throw new Error("La respuesta de la wiki complementaria no contiene páginas.");
    }

    const paginasPorTitulo = new Map(
      Object.values(paginas).map((pagina) => [claveTitulo(pagina.title), pagina]),
    );
    const titulosNormalizados = new Map();

    for (const cambio of [
      ...(resultado.query.normalized || []),
      ...(resultado.query.converted || []),
      ...(resultado.query.redirects || []),
    ]) {
      titulosNormalizados.set(claveTitulo(cambio.from), cambio.to);
    }

    for (const ficha of fichas) {
      const tituloCanonico = titulosNormalizados.get(claveTitulo(ficha.titulo)) || ficha.titulo;
      const pagina = paginasPorTitulo.get(claveTitulo(tituloCanonico))
        || paginasPorTitulo.get(claveTitulo(ficha.titulo));
      const clave = claveTitulo(ficha.titulo);

      datosFandomPorTitulo.set(
        clave,
        pagina && !pagina.missing ? datosDePaginaFandom(pagina) : null,
      );
      datosFandomProcesadosPorTitulo.add(clave);
    }
  }

  function combinarDatos(respaldoKey, respaldo) {
    const actuales = datosPorTitulo.get(respaldoKey);
    const imagen = actuales?.imagen || respaldo.imagen;
    const descripcion = actuales?.descripcion || respaldo.descripcion;
    const usoRespaldo = (!actuales?.imagen && respaldo.imagen)
      || (!actuales?.descripcion && respaldo.descripcion);
    const fuentes = [...(actuales?.fuentes || [])];

    if (usoRespaldo && !fuentes.some((fuente) => fuente.url === respaldo.fuentes[0].url)) {
      fuentes.push(respaldo.fuentes[0]);
    }

    datosPorTitulo.set(respaldoKey, {
      titulo: actuales?.titulo || respaldo.titulo,
      imagen,
      descripcion,
      fuentes,
    });
  }

  async function aplicarDatosFandom(fichas) {
    const pendientes = fichas.filter((ficha) => !datosFandomProcesadosPorTitulo.has(claveTitulo(ficha.titulo)));
    const lotes = [];

    for (let indice = 0; indice < pendientes.length; indice += 40) {
      lotes.push(pendientes.slice(indice, indice + 40));
    }

    let errorFandom = null;

    try {
      await Promise.all(lotes.map(cargarLoteFandom));
    } catch (error) {
      errorFandom = error;
      console.error("No se pudieron consultar algunos títulos de Multiverse Custom Night Wiki.", error);
    }

    for (const ficha of fichas) {
      const datos = datosFandomPorTitulo.get(claveTitulo(ficha.titulo));

      if (datos?.imagen || datos?.descripcion) {
        combinarDatos(claveTitulo(ficha.tituloWiki), datos);
      }
    }

    if (errorFandom) {
      throw errorFandom;
    }
  }

  function descripcionDesdeWikitexto(wikitexto) {
    let texto = wikitexto
      .trim()
      .replace(/^(?:<!--[\s\S]*?-->\s*|<[^>]*>\s*)+/, "")
      .trim();

    if (/^#redirect\b/i.test(texto)) {
      return null;
    }

    while (texto.startsWith("{{")) {
      let profundidad = 0;
      let finPlantilla = -1;

      for (let indice = 0; indice < texto.length - 1; indice += 1) {
        const par = texto.slice(indice, indice + 2);

        if (par === "{{") {
          profundidad += 1;
          indice += 1;
        } else if (par === "}}") {
          profundidad -= 1;
          indice += 1;

          if (profundidad === 0) {
            finPlantilla = indice + 1;
            break;
          }
        }
      }

      if (finPlantilla === -1) {
        break;
      }

      texto = texto.slice(finPlantilla).trim();
    }

    if (texto.startsWith("{{") || texto.startsWith("{|")) {
      return null;
    }

    texto = texto.split(/\n\s*\n/)[0] || "";

    while (/\{\{[^{}]*\}\}/.test(texto)) {
      texto = texto.replace(/\{\{[^{}]*\}\}/g, " ");
    }

    texto = texto
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/<ref\b[^>]*>[\s\S]*?<\/ref>/gi, " ")
      .replace(/<ref\b[^>]*\/>/gi, " ")
      .replace(/\[\[File:[\s\S]*?\]\]/gi, " ")
      .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_match, target, label) => label || target)
      .replace(/\[https?:\/\/\S+(?:\s+([^\]]+))?\]/g, (_match, label) => label || "")
      .replace(/'''|''/g, "")
      .replace(/<[^>]*>/g, " ")
      .replace(/&nbsp;/gi, " ")
      .replace(/&amp;/gi, "&")
      .replace(/&quot;/gi, "\"")
      .replace(/&#39;/gi, "'")
      .replace(/\s+/g, " ")
      .trim();

    if (!texto || /^={2,}/.test(texto)) {
      return null;
    }

    if (texto.length > 480) {
      const recorte = texto.slice(0, 480);
      const finFrase = recorte.lastIndexOf(". ");
      texto = finFrase > 200 ? recorte.slice(0, finFrase + 1) : `${recorte.trimEnd()}...`;
    }

    return texto;
  }

  function obtenerTextoRevision(pagina) {
    const revision = pagina.revisions?.[0];
    const bloque = revision?.slots?.main;
    return bloque?.["*"] || bloque?.content || "";
  }

  function crearFicha(elemento) {
    const titulo = elemento.textContent.trim();
    const detalles = document.createElement("details");
    detalles.open = true;
    const resumen = document.createElement("summary");
    const contenido = document.createElement("div");
    const botonImagen = document.createElement("button");
    const imagen = document.createElement("img");
    const descripcion = document.createElement("p");
    const fuentes = document.createElement("div");

    elemento.classList.add("animatronico-item");
    detalles.className = "animatronico";
    resumen.textContent = titulo;
    contenido.className = "animatronico-info";
    botonImagen.className = "imagen-mob-boton";
    botonImagen.type = "button";
    botonImagen.setAttribute("aria-label", `Ampliar imagen de ${titulo}`);
    imagen.className = "imagen-mob";
    imagen.src = imagenSinDatos;
    imagen.alt = "";
    imagen.loading = "lazy";
    imagen.dataset.respaldo = "true";
    descripcion.className = "descripcion-animatronico";
    descripcion.lang = "es";
    descripcion.textContent = descripcionesEspanol.get(claveTitulo(titulo)) || "Sin datos";
    fuentes.className = "fuentes-animatronico";

    imagen.addEventListener("error", () => {
      if (imagen.dataset.respaldo === "true") {
        return;
      }

      imagen.dataset.respaldo = "true";
      imagen.src = imagenSinDatos;
    });

    botonImagen.append(imagen);
    contenido.append(botonImagen, descripcion, fuentes);
    detalles.append(resumen, contenido);
    elemento.replaceChildren(detalles);

    return { titulo, tituloWiki: titulo, imagen, descripcion, fuentes };
  }

  function tituloSeguroDeImagen(url) {
    try {
      const direccion = new URL(url);
      return direccion.protocol === "https:" && (
        (direccion.hostname === "static.wikitide.net" && direccion.pathname.startsWith("/fnafmwwiki/"))
        || (direccion.hostname === "static.wikia.nocookie.net" && direccion.pathname.startsWith("/multiverse-custom-night/images/"))
      );
    } catch {
      return false;
    }
  }

  async function cargarLote(fichas) {
    const parametros = new URLSearchParams({
      action: "query",
      titles: fichas.map((ficha) => ficha.tituloWiki).join("|"),
      prop: "pageimages|revisions",
      redirects: "1",
      rvprop: "content",
      rvsection: "0",
      rvslots: "main",
      piprop: "thumbnail",
      pithumbsize: "360",
      format: "json",
      origin: "*",
    });
    const respuesta = await fetch(`${apiUrl}?${parametros.toString()}`);

    if (!respuesta.ok) {
      throw new Error(`La wiki respondió con HTTP ${respuesta.status}.`);
    }

    const resultado = await respuesta.json();
    const paginas = resultado.query?.pages;

    if (!paginas) {
      throw new Error("La respuesta de la wiki no contiene páginas.");
    }

    const paginasPorTitulo = new Map(
      Object.values(paginas).map((pagina) => [claveTitulo(pagina.title), pagina]),
    );
    const titulosNormalizados = new Map();

    for (const cambio of [
      ...(resultado.query.normalized || []),
      ...(resultado.query.converted || []),
      ...(resultado.query.redirects || []),
    ]) {
      titulosNormalizados.set(claveTitulo(cambio.from), cambio.to);
    }

    for (const ficha of fichas) {
      const tituloCanonico = titulosNormalizados.get(claveTitulo(ficha.tituloWiki)) || ficha.tituloWiki;
      const pagina = paginasPorTitulo.get(claveTitulo(tituloCanonico))
        || paginasPorTitulo.get(claveTitulo(ficha.tituloWiki));
      const wikitexto = pagina && !pagina.missing ? obtenerTextoRevision(pagina) : "";
      const clave = claveTitulo(ficha.tituloWiki);
      const actuales = datosPorTitulo.get(clave);
      const fuente = pagina && !pagina.missing
        ? {
          url: `https://fnafmw.wiki/${encodeURIComponent(pagina.title.replace(/ /g, "_"))}`,
          etiqueta: "FNAF: Management Wanted Wiki",
        }
        : null;
      const fuentes = fuente
        ? [fuente, ...(actuales?.fuentes || []).filter((item) => item.url !== fuente.url)]
        : actuales?.fuentes || [];

      datosPorTitulo.set(clave, {
        titulo: pagina && !pagina.missing ? pagina.title : actuales?.titulo || null,
        imagen: pagina && tituloSeguroDeImagen(pagina.thumbnail?.source)
          ? pagina.thumbnail.source
          : actuales?.imagen || null,
        descripcion: wikitexto ? descripcionDesdeWikitexto(wikitexto) : actuales?.descripcion || null,
        fuentes,
      });
      datosPrimariosPorTitulo.add(clave);
    }
  }

  function mostrarDatos(ficha) {
    const datos = datosPorTitulo.get(claveTitulo(ficha.tituloWiki));

    ficha.descripcion.textContent = descripcionesEspanol.get(claveTitulo(ficha.titulo)) || "Sin datos";
    ficha.descripcion.lang = "es";

    if (!datos) {
      return;
    }

    if (datos.imagen) {
      ficha.imagen.dataset.respaldo = "false";
      ficha.imagen.src = datos.imagen;
    }

    ficha.fuentes.replaceChildren();

    for (const fuente of datos.fuentes || []) {
      const enlace = document.createElement("a");
      enlace.href = fuente.url;
      enlace.target = "_blank";
      enlace.rel = "noopener";
      enlace.textContent = `Fuente: ${fuente.etiqueta}`;
      ficha.fuentes.append(enlace);
    }
  }

  async function cargarGrupo(grupo, fichas) {
    if (grupo.dataset.cargado === "true" || grupo.dataset.cargando === "true") {
      return;
    }

    grupo.dataset.cargando = "true";

    try {
      const mapaTitulos = await obtenerMapaTitulosWiki();

      for (const ficha of fichas) {
        ficha.tituloWiki = mapaTitulos.get(claveTitulo(ficha.titulo)) || ficha.titulo;
        const clave = claveTitulo(ficha.tituloWiki);

        if (datosPorTitulo.has(clave)) {
          mostrarDatos(ficha);
        }
      }

      const pendientes = fichas.filter((ficha) => !datosPrimariosPorTitulo.has(claveTitulo(ficha.tituloWiki)));
      const lotes = [];

      for (let indice = 0; indice < pendientes.length; indice += 40) {
        lotes.push(pendientes.slice(indice, indice + 40));
      }

      await Promise.all(lotes.map(cargarLote));

      let respaldoCargado = true;

      try {
        await aplicarDatosFandom(fichas);
      } catch (error) {
        respaldoCargado = false;
        console.error("No se pudieron cargar las fichas de Multiverse Custom Night Wiki.", error);
      }

      for (const ficha of fichas) {
        mostrarDatos(ficha);
      }

      grupo.dataset.cargado = respaldoCargado ? "true" : "false";
    } catch (error) {
      console.error(`No se pudieron cargar los datos del grupo "${grupo.querySelector("summary")?.textContent}".`, error);

      for (const ficha of fichas) {
        ficha.descripcion.textContent = "No se pudo consultar la wiki. Cierra y vuelve a abrir el grupo para reintentar.";
        ficha.descripcion.lang = "es";
      }
    } finally {
      delete grupo.dataset.cargando;
    }
  }

  const gruposYFichas = [];

  for (const grupo of listaFnaf.querySelectorAll(":scope > details.criatura")) {
    const fichas = Array.from(grupo.querySelectorAll(":scope > ul > li"), crearFicha);
    gruposYFichas.push({ grupo, fichas });
    grupo.addEventListener("toggle", () => {
      if (grupo.open) {
        void cargarGrupo(grupo, fichas);
      }
    });
  }

  function cargarGruposAbiertos() {
    if (!detallesFicha?.open) {
      return;
    }

    for (const { grupo, fichas } of gruposYFichas) {
      grupo.open = true;
      void cargarGrupo(grupo, fichas);
    }
  }

  detallesFicha?.addEventListener("toggle", cargarGruposAbiertos);
  cargarGruposAbiertos();
}
