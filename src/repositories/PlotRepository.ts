import { connPool } from "../database/config";
import { Plot, PlotCreateRequest } from '../models/Plot'

export class PlotRepository {
    async create( plot: PlotCreateRequest) : Promise<Plot> {
        const sql = `
            INSERT INTO plots (title, flavor_text, status)
            VALUES($1, $2, $3) RETURNING *
        `
        console.log("Executing SQL:", sql);
        console.log("With values:", [plot.title, plot.flavorText, plot.status]);
        
        try {
            let response = await connPool.query(sql, [plot.title, plot.flavorText, plot.status]);
            console.log("Database response:", response.rows[0]);
            return response.rows[0];
        } catch (error) {
            console.error("Database error:", error);
            throw error;
        }
    }

    // async findById(id : number) : Promise<Plot | null> {

    // }

    async findAll() : Promise<Plot[]>{
        const res = await connPool.query("SELECT * FROM plots")
        return res.rows;
    }

    // async update(id : number, updates : Partial<Plot>) : Promise<Plot> {

    // }

    // async delete(id : number) : Promise<Boolean>{

    // }
}