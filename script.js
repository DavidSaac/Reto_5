function cargarNoticias() {
    const contenedor = document.getElementById("noticias");
    contenedor.innerHTML = "<p>Cargando noticias...</p>";

    fetch("https://api.spaceflightnewsapi.net/v4/articles/")
        .then(respuesta => respuesta.json())
        .then(datos => {
            contenedor.innerHTML = "";

            datos.results.slice(0, 5).forEach(noticia => {
                const div = document.createElement("div");
                div.className = "noticia";

                div.innerHTML = `
                    <h3>${noticia.title}</h3>
                    <p>${noticia.summary.substring(0, 120)}...</p>
                    <a href="${noticia.url}" target="_blank">Leer más</a>
                `;

                contenedor.appendChild(div);
            });
        })
        .catch(error => {
            contenedor.innerHTML = "<p>No se pudieron cargar las noticias.</p>";
        });
}

cargarNoticias();