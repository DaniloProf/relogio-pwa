const horaEl = document.getElementById("hora");
const dataEl = document.getElementById("data");
const toggle = document.getElementById("toggleTema");

function atualizar() {
    const agora = new Date();
    horaEl.textContent = agora.toLocaleTimeString("pt-BR");
    dataEl.textContent = agora.toLocaleDateString("pt-BR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

setInterval(atualizar,1000);
atualizar();

if (localStorage.getItem("tema")==="dark") {
    document.body.classList.add("dark");
    toggle.checked = true;
}

toggle.addEventListener("change",()=>{
    document.body.classList.toggle("dark");
    localStorage.setItem("tema", toggle.checked ? "dark" : "light");
});

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js");
}
