import { Request, Response } from "express";
import { PlotService } from "../services/PlotService";
import { Plot, PlotCreateRequest } from "../models/Plot";

export class PlotController {
    constructor( private service : PlotService){}

    allPlots = async (req : Request, res : Response) => {
        try{
            const plots = await this.service.getAll()

            res.status(200).json(
                {
                    data : plots
                }
            )
        }catch(err){
            res.status(500).json(
                {
                    statusCode: 500, 
                    message: err instanceof Error ? err.message : String(err)
                }
            )
        }

    }

    create = async (req : Request, res : Response) => {
        const { title, flavorText, status } = req.body

        const plotRequest : PlotCreateRequest = {
            title,
            flavorText,
            status
        }
        console.log("Req body: ", req.body)

        try{
            const createResponse = await this.service.createPlot(plotRequest)
            res.status(201).json({
                message: "Record sucessfully created!",
                data: createResponse
            })
        }catch(err){
            res.status(400).json({
                message: err instanceof Error ? err.message : String(err)
            })
        }
    }
}