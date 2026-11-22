class SaludoPersonal extends HTMLElement {

    constructor(){
        super();

        this.attachShadow({ mode: "open" });

        this.shadowRoot.innerHTML = `
            <p></p>
        `;


    }

    static get observedAttributes() {
        return ["nombre", "color"];
    }

    connectedCallback () {
        this.actualizarSaludo();
    }

    attributeChangedCallback () {
        this.actualizarSaludo();
    }


    actualizarSaludo() {
        let nombre = this.getAttribute("nombre");

        if(nombre === null){
            nombre = "desconocido";
        }

        //guardamos el nombre para mostrarlo
        let saludo = this.shadowRoot.querySelector("p");

        saludo.textContent = "Hola, " + nombre;

        let color = this.getAttribute("color");

        if(color !== null){
            saludo.style.color = color; //aplicamos el color que hemos puesto en index
        }
    }

}





customElements.define("saludo-personal", SaludoPersonal);
