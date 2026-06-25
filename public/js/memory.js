const app = document.querySelector("#app")

if(app) {
    const memoryInterval = Number(app.dataset.memory)
    if(memoryInterval > 0) {
        reload(memoryInterval)
    }
}

function reload(memoryInterval) {
    setTimeout(() => {
        window.location.href = "/memory"
    }, memoryInterval)
}