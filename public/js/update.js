const form = document.querySelector("form")
if(form) {
    form.addEventListener("submit", async (e) => {
        e.preventDefault()
        const memory = form.elements.memory.value.trim()
        const uptime = form.elements.uptime.value.trim()
        try {
            const response = await fetch("/update", {
                method: "PUT",
                body: JSON.stringify({ memory, uptime }),
                headers: { "Content-Type": "application/json" }
            })
            const json = await response.json()
            if(json.error === 0) {
                form.querySelectorAll("select, button").forEach(el => el.disabled = true)
                showMessage("info", json.message)
                setTimeout(() => {
                    window.location.href = "/"
                }, 3000)
            }
            else {
                showMessage("danger", json.message)
            }
        }
        catch(error) {
            showMessage("danger", "Error while trying to update settings")
        }
    })
}