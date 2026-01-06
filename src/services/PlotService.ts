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
}