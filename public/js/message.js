function showMessage(messageType, messageText) {
    const alert_message = document.querySelector(".alert")
    if(alert_message) {
        alert_message.classList.remove("alert-info", "alert-danger")
        const typeClass = {
            info: "alert-info",
            danger: "alert-danger"
        }
        alert_message.classList.add(typeClass[messageType])
        const message = alert_message.querySelector(".message")
        message.textContent = messageText
        alert_message.classList.remove("d-none")
    }
}