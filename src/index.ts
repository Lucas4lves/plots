import express, { json, Request, Response } from 'express'
import { PlotRepository } from './repositories/PlotRepository'
import { PlotService } from './services/PlotService'
import { PlotController } from './controllers/PlotController'

const app = express()

app.use(json())

const plotsRepo = new PlotRepository()
const plotsService = new PlotService(plotsRepo)
const controller = new PlotController(plotsService)


app.get("/home", ((req : Request, res : Response ) => {
    res.status(200).json({
        "message" : "Let's go!"
    })
}))

app.get("/plots", controller.allPlots)
app.post("/plots", controller.create)

app.listen(process.env.APP_PORT, () => console.log("Server running on port", process.env.APP_PORT))