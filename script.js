
document.addEventListener("DOMContentLoaded", () => {

  // ==================================
  // 1. MENÚ RESPONSIVE
  // ==================================

  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const abierto = navLinks.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", abierto);
      menuToggle.textContent = abierto ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      });
    });
  }

  // ==================================
  // 2. AÑO AUTOMÁTICO
  // ==================================

  const year = document.querySelector("#year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // ==================================
  // 3. ESTILOS Y ANIMACIONES
  // ==================================

  const estilos = document.createElement("style");

  estilos.textContent = `

    /* ANIMACIONES GENERALES */

    .animar {
      opacity: 0;
      transform: translateY(35px);
      transition: opacity .7s ease, transform .7s ease;
    }

    .animar.visible {
      opacity: 1;
      transform: translateY(0);
    }

    .service-card,
    .sector {
      transition: transform .3s ease, box-shadow .3s ease;
    }

    .service-card:hover,
    .sector:hover {
      transform: translateY(-8px);
    }

    /* GALERÍA */

    .gallery-grid figure {
      cursor: zoom-in;
    }

    .lightbox {
      position: fixed;
      inset: 0;
      z-index: 9999;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 25px;
      background: rgba(0,0,0,.94);
      opacity: 0;
      visibility: hidden;
      transition: .3s ease;
    }

    .lightbox.activo {
      opacity: 1;
      visibility: visible;
    }

    .lightbox img {
      max-width: 90%;
      max-height: 85vh;
      object-fit: contain;
      box-shadow: 0 15px 50px rgba(0,0,0,.5);
    }

    .lightbox-cerrar {
      position: absolute;
      top: 20px;
      right: 25px;
      border: 0;
      background: none;
      color: white;
      font-size: 38px;
      cursor: pointer;
    }

    /* ESTADÍSTICAS INTERACTIVAS */

    .number-item {
      cursor: default;
      transition: transform .35s ease, box-shadow .35s ease;
    }

    .number-item.animar.visible:hover {
      transform: translateY(-9px);
    }

    .number-item strong {
      display: inline-block;
      transition: transform .35s ease, color .35s ease;
    }

    .number-item:hover strong {
      transform: scale(1.08);
      color: #ffffff;
    }

    /* WHATSAPP FLOTANTE */

    .whatsapp-flotante {
      position: fixed;
      right: 24px;
      bottom: 24px;
      z-index: 1000;
      display: flex;
      align-items: center;
      gap: 12px;
      text-decoration: none;
      background: transparent;
      transition: transform .3s ease;
    }

    .whatsapp-flotante:hover {
      transform: translateY(-5px);
    }

    .whatsapp-mensaje {
      display: block;
      background: white;
      color: #222;
      padding: 13px 17px;
      border-radius: 12px;
      font-size: 14px;
      font-weight: 600;
      white-space: nowrap;
      box-shadow: 0 4px 18px rgba(0,0,0,.2);
      transition: background .3s, color .3s, transform .3s;
      animation: aparecerBurbuja .7s ease both;
    }

    .whatsapp-flotante:hover .whatsapp-mensaje {
      background: #25D366;
      color: white;
      transform: translateX(-4px);
    }

    .whatsapp-flotante svg {
      display: block;
      width: 60px;
      height: 60px;
      padding: 13px;
      box-sizing: border-box;
      background: #25D366;
      border-radius: 50%;
      flex-shrink: 0;
      box-shadow: 0 5px 20px rgba(37,211,102,.4);
      animation: pulsoWhatsApp 2s infinite;
      transition: transform .3s;
    }

    .whatsapp-flotante:hover svg {
      transform: rotate(-10deg) scale(1.08);
    }

    @keyframes pulsoWhatsApp {
      0% {
        box-shadow: 0 0 0 0 rgba(37,211,102,.5);
      }
      70% {
        box-shadow: 0 0 0 13px rgba(37,211,102,0);
      }
      100% {
        box-shadow: 0 0 0 0 rgba(37,211,102,0);
      }
    }

    @keyframes aparecerBurbuja {
      from {
        opacity: 0;
        transform: translateX(15px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    /* BARRA DE PROGRESO */

    .progreso-scroll {
      position: fixed;
      top: 0;
      left: 0;
      height: 4px;
      width: 0;
      background: #f28a24;
      z-index: 10000;
    }

    /* CELULARES */

    @media (max-width: 480px) {

      .whatsapp-flotante {
        right: 15px;
        bottom: 15px;
        gap: 8px;
      }

      .whatsapp-mensaje {
        font-size: 12px;
        padding: 10px 12px;
      }

      .whatsapp-flotante svg {
        width: 54px;
        height: 54px;
      }

    }

    /* ACCESIBILIDAD */

    @media (prefers-reduced-motion: reduce) {

      .animar {
        opacity: 1;
        transform: none;
        transition: none;
      }

      .whatsapp-mensaje,
      .whatsapp-flotante svg {
        animation: none;
      }

    }

  `;

  document.head.appendChild(estilos);

  // ==================================
  // 4. ELEMENTOS QUE APARECEN AL SCROLL
  // ==================================

  const elementosAnimados = document.querySelectorAll(
    ".section-head, .service-card, .about-photo, .about-copy, .number-item, .sector, .gallery-grid figure, .contact-grid"
  );

  elementosAnimados.forEach(elemento => {
    elemento.classList.add("animar");
  });

  if ("IntersectionObserver" in window) {

    const observador = new IntersectionObserver((entradas, observer) => {

      entradas.forEach(entrada => {

        if (entrada.isIntersecting) {
          entrada.target.classList.add("visible");
          observer.unobserve(entrada.target);
        }

      });

    }, {
      threshold: 0.15
    });

    elementosAnimados.forEach(elemento => {
      observador.observe(elemento);
    });

  } else {

    elementosAnimados.forEach(elemento => {
      elemento.classList.add("visible");
    });

  }

  // ==================================
  // 5. GALERÍA AMPLIABLE
  // ==================================

  const imagenesGaleria = document.querySelectorAll(
    ".gallery-grid img"
  );

  const lightbox = document.createElement("div");
  lightbox.className = "lightbox";

  lightbox.innerHTML = `
    <button class="lightbox-cerrar" aria-label="Cerrar imagen">×</button>
    <img src="" alt="">
  `;

  document.body.appendChild(lightbox);

  const imagenGrande = lightbox.querySelector("img");
  const cerrarLightbox = lightbox.querySelector(".lightbox-cerrar");

  imagenesGaleria.forEach(imagen => {

    imagen.addEventListener("click", () => {

      imagenGrande.src = imagen.src;
      imagenGrande.alt = imagen.alt;

      lightbox.classList.add("activo");
      document.body.style.overflow = "hidden";

    });

  });

  function cerrarImagen() {
    lightbox.classList.remove("activo");
    document.body.style.overflow = "";
  }

  cerrarLightbox.addEventListener("click", cerrarImagen);

  lightbox.addEventListener("click", evento => {

    if (evento.target === lightbox) {
      cerrarImagen();
    }

  });

  document.addEventListener("keydown", evento => {

    if (evento.key === "Escape") {
      cerrarImagen();
    }

  });

  // ==================================
  // 6. WHATSAPP CON BURBUJA INTERACTIVA
  // ==================================

  const whatsapp = document.createElement("a");

  whatsapp.className = "whatsapp-flotante";
  whatsapp.href = "https://wa.me/5491136974938";
  whatsapp.target = "_blank";
  whatsapp.rel = "noopener noreferrer";

  whatsapp.setAttribute(
    "aria-label",
    "Contactar por WhatsApp"
  );

  whatsapp.title = "Contactanos por WhatsApp";

  whatsapp.innerHTML = `
    <span class="whatsapp-mensaje">
      ¿Necesitás ayuda? ¡Escribinos!
    </span>

    <svg viewBox="0 0 24 24" fill="white" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.273.297-1.04 1.016-1.04 2.479s1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.511-5.26c.002-5.45 4.437-9.884 9.888-9.884 2.64 0 5.122 1.03 6.985 2.896a9.825 9.825 0 0 1 2.892 6.993c-.003 5.45-4.437 9.887-9.88 9.887"/>
    </svg>
  `;

  document.body.appendChild(whatsapp);

  // ==================================
  // 7. BARRA DE PROGRESO DE LA PÁGINA
  // ==================================

  const progreso = document.createElement("div");
  progreso.className = "progreso-scroll";

  document.body.appendChild(progreso);

  function actualizarProgreso() {

    const altura = document.documentElement.scrollHeight -
      window.innerHeight;

    const porcentaje = altura > 0
      ? (window.scrollY / altura) * 100
      : 0;

    progreso.style.width = porcentaje + "%";

  }

  window.addEventListener("scroll", actualizarProgreso);
  actualizarProgreso();

  // ==================================
  // 8. ESTADÍSTICAS ANIMADAS
  // ==================================

  const estadisticas = document.querySelectorAll(".number-item");

  function animarNumero(elemento, valorFinal, prefijo = "", sufijo = "") {

    const duracion = 1400;
    const inicio = performance.now();

    function actualizar(tiempo) {

      const avance = Math.min(
        (tiempo - inicio) / duracion,
        1
      );

      const valor = Math.floor(avance * valorFinal);

      elemento.textContent = prefijo + valor + sufijo;

      if (avance < 1) {
        requestAnimationFrame(actualizar);
      } else {
        elemento.textContent = prefijo + valorFinal + sufijo;
      }

    }

    requestAnimationFrame(actualizar);

  }

  if ("IntersectionObserver" in window) {

    const observadorEstadisticas = new IntersectionObserver((entradas, observer) => {

      entradas.forEach(entrada => {

        if (entrada.isIntersecting) {

          const elemento = entrada.target;
          const numero = elemento.querySelector("strong");

          if (numero && !numero.dataset.animado) {

            numero.dataset.animado = "true";

            const textoOriginal = numero.textContent.trim();

            // PRIMERA ESTADÍSTICA: +18

            if (textoOriginal === "+18") {
              animarNumero(numero, 18, "+");
            }

            // SEGUNDA ESTADÍSTICA: 24/7

            else if (textoOriginal === "24/7") {
              animarNumero(numero, 24, "", "/7");
            }

          }

          observer.unobserve(elemento);

        }

      });

    }, {
      threshold: 0.5
    });

    estadisticas.forEach(elemento => {
      observadorEstadisticas.observe(elemento);
    });

  }

});
