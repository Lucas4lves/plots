import express, {Request, Response } from 'express'
import cors from 'cors'

import { PlotRepository } from './repositories/PlotRepository'
import { PlotService } from './services/PlotService'
import { PlotController } from './controllers/PlotController'
import { connPool } from './database/config'

const app = express()

app.use(express.json())
app.use(cors())

const plotsRepo = new PlotRepository(connPool)
const plotsService = new PlotService(plotsRepo)
const controller = new PlotController(plotsService)

app.get("/home", ((req : Request, res : Response ) => {
    res.status(200).json({
        "message" : "Let's go!"
    })
}))

app.get("/plots", controller.allPlots)
app.get("/plots/:id", controller.getById)
app.post("/plots", controller.create)
app.post("/plots/:id", controller.update)
app.delete("/plots/:id", controller.delete)

app.listen(process.env.APP_PORT, () => console.log("Server running on port", process.env.APP_PORT))