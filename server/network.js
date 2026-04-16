class TrafficNode {
    constructor(id, neighbors) {
        this.id = id;
        this.neighbors = neighbors;
        this.vehicleCount = Math.floor(Math.random() * 20);
        this.signal = "RED";
    }

    updateTraffic() {
        const change = Math.floor(Math.random() * 5) - 2;
        this.vehicleCount = Math.max(0, this.vehicleCount + change);
    }

    decideSignal(neighborData) {
        let avg = neighborData.reduce((a, b) => a + b, 0) / neighborData.length || 0;

        let pressure = this.vehicleCount - avg;

        let targetSignal = pressure > 2 ? "GREEN" : "RED";

        if (this.signal !== targetSignal) {
            this.signal = "YELLOW";

            setTimeout(() => {
                this.signal = targetSignal;
            }, 700);
        }
    }
}

module.exports = TrafficNode;