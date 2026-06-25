const app = document.querySelector("#app")

if(app) {
    const uptime = Number(app.dataset.uptime)
    if(uptime > 0) {
        reload(uptime)
    }
}

function reload(uptime) {
    setTimeout(() => {
        window.location.href = "/"
    }, uptime)
}