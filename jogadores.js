const playerStats = {
    lionel: {
        name: "Lionel Julian",
        zone: "Terço ofensivo, corredor central-direito",
        possession: "42%",
        shots: "3,8",
        speed: "29,4 km/h",
        assists: "7",
        x: 445,
        y: 180,
        rx: 120,
        ry: 105
    },
    itachi: {
        name: "Itachi Uchiha",
        zone: "Meio-campo central",
        possession: "55%",
        shots: "2,1",
        speed: "27,8 km/h",
        assists: "11",
        x: 310,
        y: 200,
        rx: 135,
        ry: 105
    },
    carlos: {
        name: "Carlos Mendes",
        zone: "Terço defensivo, setor central",
        possession: "61%",
        shots: "0,7",
        speed: "28,5 km/h",
        assists: "2",
        x: 155,
        y: 200,
        rx: 105,
        ry: 110
    },
    junio: {
        name: "Junio Maldini",
        zone: "Corredor lateral esquerdo",
        possession: "48%",
        shots: "1,3",
        speed: "31,2 km/h",
        assists: "8",
        x: 225,
        y: 310,
        rx: 110,
        ry: 90
    },
    sofia: {
        name: "Sofia Martins",
        zone: "Terço defensivo, setor central",
        possession: "59%",
        shots: "0,5",
        speed: "27,1 km/h",
        assists: "3",
        x: 155,
        y: 200,
        rx: 105,
        ry: 110
    }
};

const statsModal = document.querySelector("#playerStatsModal");

statsModal.addEventListener("show.bs.modal", (event) => {
    const trigger = event.relatedTarget;
    if (!(trigger instanceof HTMLElement)) {
        return;
    }

    const stats = playerStats[trigger.dataset.player];
    if (!stats) {
        console.error(`Estatísticas não encontradas para o jogador "${trigger.dataset.player}".`);
        return;
    }

    statsModal.querySelector("#playerStatsTitle").textContent = stats.name;
    statsModal.querySelector("#statsZoneDescription").textContent =
        `${stats.zone} — ${stats.possession} das ações com posse acontecem nesta área.`;
    statsModal.querySelector("#statsPossession").textContent = stats.possession;
    statsModal.querySelector("#statsShots").textContent = stats.shots;
    statsModal.querySelector("#statsSpeed").textContent = stats.speed;
    statsModal.querySelector("#statsAssists").textContent = stats.assists;

    const heatZone = statsModal.querySelector("#statsHeatZone");
    heatZone.setAttribute("cx", stats.x);
    heatZone.setAttribute("cy", stats.y);
    heatZone.setAttribute("rx", stats.rx);
    heatZone.setAttribute("ry", stats.ry);
});
