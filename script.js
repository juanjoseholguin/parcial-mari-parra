const catalogo = document.getElementById("catalogo");

// carrito
const carrito = [];

// traer JSON
fetch("productos.json")
  .then((res) => res.json())
  .then((productos) => {
    productos.forEach((producto) => {
      const card = document.createElement("div");
      card.classList.add("card");

      const nombre = document.createElement("h2");
      nombre.textContent = producto.nombre;

      const img = document.createElement("img");
      img.src = producto.imagen;

      const desc = document.createElement("p");
      desc.textContent = producto.descripcion;

      const precio = document.createElement("p");
      precio.textContent = "$" + producto.precio;

      // botón carrito
      const boton = document.createElement("button");
      boton.textContent = "Agregar al carrito";

      boton.addEventListener("click", () => {
        carrito.push(producto.nombre);
        console.log("Carrito:", carrito);

        boton.textContent = "Agregadoooo";
        boton.disabled = true;
      });

      // reseñas
      const btnReseñas = document.createElement("button");
      btnReseñas.textContent = "Ver reseñasss :)";

      const contReseñas = document.createElement("div");
      contReseñas.style.display = "none";

      if (producto.reseñas.length === 0) {
        const p = document.createElement("p");
        p.textContent = "No hay reseñas";
        contReseñas.appendChild(p);
      } else {
        producto.reseñas.forEach((r) => {
          const p = document.createElement("p");
          p.textContent = `${r.usuario}: ${r.texto}`;
          contReseñas.appendChild(p);
        });
      }

      btnReseñas.addEventListener("click", () => {
        contReseñas.style.display =
          contReseñas.style.display === "none" ? "block" : "none";
      });

      // armar card
      card.appendChild(nombre);
      card.appendChild(img);
      card.appendChild(desc);
      card.appendChild(precio);
      card.appendChild(boton);
      card.appendChild(btnReseñas);
      card.appendChild(contReseñas);

      catalogo.appendChild(card);
    });
  })
  .catch((error) => {
    console.error("Error cargando JSON:", error);
  });
