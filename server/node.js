const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const TrafficNode = require("./network");
const config = require("./config");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("client"));

const nodes = {};

config.forEach(n => {
    nodes[n.id] = new TrafficNode(n.id, n.neighbors);
});

setInterval(() => {

    // update traffic
    Object.values(nodes).forEach(node => node.updateTraffic());

    // distributed decision
    Object.values(nodes).forEach(node => {
        let neighborData = node.neighbors.map(n => nodes[n].vehicleCount);
        node.decideSignal(neighborData);
    });

    io.emit("update", nodes);

}, 1000);

io.on("connection", () => {
    console.log("Client connected");
});

server.listen(3000, () => {
    console.log("Running on http://localhost:3000");
});