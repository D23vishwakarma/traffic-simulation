const nodes = [
    { id: "A", neighbors: ["B", "D"] },
    { id: "B", neighbors: ["A", "C", "E"] },
    { id: "C", neighbors: ["B", "F"] },
    { id: "D", neighbors: ["A", "E"] },
    { id: "E", neighbors: ["B", "D", "F"] },
    { id: "F", neighbors: ["C", "E"] }
];

module.exports = nodes;