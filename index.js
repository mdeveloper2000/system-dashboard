import express from "express"
import { fileURLToPath } from "url"
import path from "path"
import router from "./routes/routes.js"

const PORT = process.env.PORT || 3000

const app = express()
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

app.use(express.json())
app.use(express.static(path.join(__dirname, "public")))
app.set("view engine", "ejs")

app.use("/bootstrapcss", express.static(path.join(__dirname, "node_modules/bootstrap/dist/css")))
app.use("/bootstrapicons", express.static(path.join(__dirname, "node_modules/bootstrap-icons/font")))

app.use(router)

app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`)
})