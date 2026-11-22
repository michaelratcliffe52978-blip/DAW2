class PopupInfo extends HTMLElement {

    constructor() {
        super();

        this.attachShadow({ mode: "open" });

        let texto = this.getAttribute("texto");

        this.shadowRoot.innerHTML = `
            <style>
                .info {
                    display: none;
                    background-color: lightblue;
                    padding: 10px;
                    width: 200px;
                }

                .icono:hover + .info {
                    display: block;
                }
            </style>

            <span class="icono">Pasa el ratón por aquí</span>
            <div class="info">${texto}</div>
        `;
    }

}

customElements.define("popup-info", PopupInfo);
