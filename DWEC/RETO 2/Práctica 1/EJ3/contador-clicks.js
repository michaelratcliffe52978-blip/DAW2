
class ContadorClicks extends HTMLElement {

    constructor() {
        super();

        this.attachShadow({ mode: "open" });

        this.shadowRoot.innerHTML = `
            <button id="restar">-</button>
            <span id="valor">0</span>
            <button id="sumar">+</button>
        `;
    }

    connectedCallback() {

        this.valor = Number(this.getAttribute("inicio")) || 0;
        this.max = this.getAttribute("max");

        let numero = this.shadowRoot.getElementById("valor");
        numero.textContent = this.valor;

        this.shadowRoot.getElementById("sumar").addEventListener("click", () => {
            this.cambiar(1);
        });

        this.shadowRoot.getElementById("restar").addEventListener("click", () => {
            this.cambiar(-1);
        });
    }

    cambiar(numero) {

        if (this.max !== null && this.valor + numero > Number(this.max)) {
            return;
        }

        this.valor = this.valor + numero;

        this.shadowRoot.getElementById("valor").textContent = this.valor;

        this.dispatchEvent(new CustomEvent("cambio", {
            detail: this.valor
        }));
    }
}

customElements.define("contador-clicks", ContadorClicks);
