class Voo {
    constructor(codigo, destino) {
        this.codigo = codigo;
        this.destino = destino;
        this.altitude = 0;
        this.progresso = 5;
        this.status = "STANDBY";
        
        // Elementos do DOM guardados como atributos do objeto
        this.aviaoEl = document.getElementById("aviao");
        this.btnDecolar = document.getElementById("btn-decolar");
        this.btnPousar = document.getElementById("btn-pousar");
    }

    // O coração do sistema: sincroniza o Objeto JS com o Navegador
    atualizarUI() {
        document.getElementById("info-codigo").innerText = this.codigo;
        document.getElementById("info-status").innerText = this.status;
        document.getElementById("info-altitude").innerText = this.altitude;
        document.getElementById("info-destino").innerText = this.destino;

        // Movimento visual
        this.aviaoEl.style.left = `${this.progresso}%`;
        this.aviaoEl.style.bottom = `${30 + (this.altitude / 30)}px`;

        // Controle de cor do status
        const statusSpan = document.getElementById("info-status");
        statusSpan.style.color = this.altitude > 0 ? "#00f2fe" : "#94a3b8";
    }

    decolar() {
        if (this.altitude === 0) {
            this.status = "FLYING";
            this.altitude = 6000;
            this.progresso = 80; // Voa automaticamente para próximo do destino
            
            // Gerencia botões
            this.btnDecolar.classList.add("disabled");
            this.btnPousar.classList.remove("disabled");

            // Inclina o nariz do avião para cima
            this.aviaoEl.style.transform = "rotate(-15deg)";
            
            this.atualizarUI();

            // Após a transição (5s), nivela o avião
            setTimeout(() => {
                this.aviaoEl.style.transform = "rotate(0deg)";
            }, 5000);
        }
    }

    pousar() {
        if (this.altitude > 0) {
            this.status = "LANDING";
            this.altitude = 0;
            this.progresso = 90; // Vai para a pista final

            this.btnPousar.classList.add("disabled");
            
            // Inclina para baixo
            this.aviaoEl.style.transform = "rotate(10deg)";
            this.atualizarUI();

            setTimeout(() => {
                this.aviaoEl.style.transform = "rotate(0deg)";
                this.status = "ARRIVED";
                this.atualizarUI();
                alert(`Check-in concluído em ${this.destino}!`);
            }, 5000);
        }
    }
}

// Instanciação (Iniciando o sistema com um voo real)
const meuVoo = new Voo("SKY-777", "RECIFE");
meuVoo.atualizarUI();