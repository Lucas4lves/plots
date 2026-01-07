import { Request, Response } from "express";
import { PlotService } from "../services/PlotService";
import { PlotCreateRequest } from "../models/Plot";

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

    getById = async (req : Request, res : Response) => {
        const { id } = req.params;

        if(!id){
            return res.status(400).json({
                message: "Id must be positive and not null"
            })
        }

        const plot = await this.service.getById(parseInt(id));

        if(!plot){
            return res.status(200).json({
                message: "Plot could not be found!"
            })
        }

        return res.status(200).json({
            data : plot
        })
    }

    update = async (req: Request, res : Response) => {
        const id = req.params.id;
        const updates = req.body;

        const updateRequest = await this.service.update(parseInt(id), updates);

        if(!updateRequest){
            return res.status(500).json({
                message: "Could not retrieve any data"
            })
        }

        return res.status(200).json({
            message: "Record updated successfully!"
        })

    }

    delete = async (req : Request, res : Response) =>{
        const id = req.params.id
        const deletedPlot = await this.service.deletePlot(parseInt(id));

        console.log(deletedPlot)

        if(deletedPlot){
            return res.status(204).send();
        }

        return res.status(500).json({
            message: "Unable to delete a resource with the id " + id
        })
    }
}