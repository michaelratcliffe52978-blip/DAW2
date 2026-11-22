 
class TarjetaUsuario extends HTMLElement {

    constructor() {
        super();

        this.attachShadow({ mode: "open" });
    }

    connectedCallback() {
        //buscamos el template
        const plantilla = document.getElementById("plantilla-tarjeta");

        //clonamos
        const contenido = plantilla.content.cloneNode(true);

        this.shadowRoot.appendChild(contenido);

        let rol = this.getAttribute("rol");

        let etiqueta = this.shadowRoot.querySelector(".rol");

        etiqueta.textContent = rol;

    }

}

customElements.define("tarjeta-usuario", TarjetaUsuario);
