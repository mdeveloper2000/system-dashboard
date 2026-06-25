import { Router } from "express"
import { cpu_details, index, memory_details, notfound, os_details, settings_details, settings_update } from "../controllers/controller.js"

const router = Router()

router.get("/", index)
router.get("/os", os_details)
router.get("/cpu", cpu_details)
router.get("/memory", memory_details)
router.get("/settings", settings_details)
router.put("/update", settings_update)
router.use((req, res) => {
    notfound(req, res)
})

export default router