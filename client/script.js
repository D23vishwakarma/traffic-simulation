const socket = io();
const container = document.getElementById("container");
const stats = document.getElementById("stats");

let prevSignals = {};

// 🚗 generate cars with better visuals
function generateCars(count) {
    let cars = "";
    let numCars = Math.min(count, 6);

    for (let i = 0; i < numCars; i++) {

        let speed = (Math.random() * 2 + 2).toFixed(2);

        if (i % 2 === 0) {
            // horizontal lanes
            let laneClass = (i % 4 === 0) ? "lane-h1" : "lane-h2";

            cars += `<div class="car horizontal ${laneClass}"
                style="animation-duration:${speed}s;"></div>`;
        } else {
            // vertical lanes
            let laneClass = (i % 3 === 0) ? "lane-v1" : "lane-v2";

            cars += `<div class="car vertical ${laneClass}"
                style="animation-duration:${speed}s;"></div>`;
        }
    }

    return cars;
}

socket.on("update", (nodes) => {

    container.innerHTML = "";

    // 📊 calculate total vehicles
    let totalVehicles = 0;

    Object.values(nodes).forEach(node => {
        totalVehicles += node.vehicleCount;
    });

    // 📊 update stats panel
    stats.innerHTML = `
        <h3>📊 System Stats</h3>
        🚗 Total Vehicles: ${totalVehicles}
    `;

    Object.values(nodes).forEach(node => {

        // 🔊 play sound when signal changes
        if (prevSignals[node.id] && prevSignals[node.id] !== node.signal) {
            new Audio("https://www.soundjay.com/buttons/beep-07.wav").play();
        }
        prevSignals[node.id] = node.signal;

        const div = document.createElement("div");
        div.className = "node";

        div.innerHTML = `
            <div class="road-horizontal"></div>
            <div class="road-vertical"></div>

            <!-- 🚦 TRAFFIC LIGHT -->
            <div class="light-box">
                <div class="light red ${node.signal === "RED" ? "active" : ""}"></div>
                <div class="light yellow ${node.signal === "YELLOW" ? "active" : ""}"></div>
                <div class="light green ${node.signal === "GREEN" ? "active" : ""}"></div>
            </div>

            <!-- 🚗 CARS -->
            ${generateCars(node.vehicleCount)}

            <!-- 📍 NODE INFO -->
            <div class="info">
                🚦 Node ${node.id} <br>
                🚗 Vehicles: ${node.vehicleCount} <br>
                ⚡ Signal: ${node.signal}
            </div>
        `;

        container.appendChild(div);
    });
});