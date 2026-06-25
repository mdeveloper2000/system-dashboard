import os from "os"
import { getIcon } from "../utils/utils.js"
import { settings } from "../settings.js"

export const index = (req, res) => {
    try {
        const version = os.version()
        const icon = getIcon(os.platform())
        const cpus = os.cpus()
        const freemem = os.freemem()
        const uptime = os.uptime()
        return res.render("home", { page: "Home", cpu: cpus[0].model, freemem: (freemem / 1024 / 1024).toFixed(2) + " MB", version, uptime, settings, icon })
    }
    catch(error) {
        console.error(error)
        return res.status(500).send("Internal Server Error")
    }
}

export const os_details = (req, res) => {
    try {
        const platform = os.platform()
        const version = os.version()
        const type = os.type()
        const icon = getIcon(platform)
        return res.render("os", { page: 'OS (Details)', platform, version, type, icon })
    }
    catch(error) {
        console.error(error)
        return res.status(500).send("Internal Server Error")
    }
}

export const cpu_details = (req, res) => {
    try {
        const cpus = os.cpus()
        const arch = os.arch()
        return res.render("cpu", { page: "CPU (Details)", cpus, arch })
    }
    catch(error) {
        console.error(error)
        return res.status(500).send("Internal Server Error")
    }
}

export const memory_details = (req, res) => {
    try {
        return res.render("memory", { page: "Memory (Details)", memory: getMemoryDetails(), settings })
    }
    catch(error) {
        console.error(error)
        return res.status(500).send("Internal Server Error")
    }
}

export const settings_details = (req, res) => {
    try {
        return res.render("settings", { page: "Settings", settings })
    }
    catch(error) {
        console.error(error)
        return res.status(500).send("Internal Server Error")
    }
}

export const notfound = (req, res) => {
    try {
        return res.status(404).render("404", { page: "404" })
    }
    catch(error) {
        console.error(error)
        return res.status(500).send("Internal Server Error")
    }    
}

export const settings_update = (req, res) => {
    try {
        const { memory, uptime } = req.body
        settings.memoryInterval = Number(memory) || 0
        settings.uptimeInterval = Number(uptime) || 0
        return res.json({ error: 0, message: "Settings updated" })
    }
    catch(error) {
        console.error(error)
        return res.status(500).send("Internal Server Error")
    }
}

const getMemoryDetails = () => {
    const freemem = os.freemem()
    const totalmem = os.totalmem()
    const totalmemMB = Math.round(totalmem / 1024 ** 2)
    const totalmemGB = Math.round(totalmem / 1024 ** 3)    
    const freememMB = freemem / 1024 ** 2
    const freememGB = freemem / 1024 ** 3    
    const usedMemory = Math.round((totalmem - freemem) * 100 / totalmem)
    const remainingMemory = 100 - usedMemory
    const memory = {
        freemem, totalmem, totalmemMB, totalmemGB, freememMB, freememGB, usedMemory, remainingMemory
    }
    return memory
}