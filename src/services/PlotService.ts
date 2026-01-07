import { PlotRepository } from "../repositories/PlotRepository";
import { Plot, PlotCreateRequest } from '../models/Plot'

export class PlotService{
    constructor(private repo : PlotRepository){}

    async getAll() : Promise<Plot[]> {
        const results = await this.repo.findAll()

        return results;
    }

    async createPlot(plot: PlotCreateRequest) : Promise<Plot> {
        const results = await this.repo.create(plot);

        return results;
    }

    async getById(id : number) : Promise<Plot | null> {
        const res = await this.repo.findById(id);

        if(res){
            return res;
        }
        return null;
    }

    async update(id : number, updates : Partial<Plot>) : Promise<Plot> {
        const results = await this.repo.update(id, updates);

        return results;
    }

    async deletePlot(id : number) : Promise<Boolean>
    {
        const plotToDelete = await this.repo.delete(id);

        if(plotToDelete){
            return true;
        }

        return false;
    }
}