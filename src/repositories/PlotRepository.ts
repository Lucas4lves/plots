import { Pool } from "pg";
import { Plot, PlotCreateRequest } from '../models/Plot'
import { writeUpdateStatetement } from "../utils/updateStatement";

export class PlotRepository {
    private plotDbPool : Pool

    constructor(dbPool : Pool){
        this.plotDbPool = dbPool
    }

    async create( plot: PlotCreateRequest) : Promise<Plot> {
        const sql = `
            INSERT INTO plots (title, flavor_text, status)
            VALUES($1, $2, $3) RETURNING *
        `
        console.log("Executing SQL:", sql);
        console.log("With values:", [plot.title, plot.flavorText, plot.status]);
        
        try {
            let response = await this.plotDbPool.query(sql, [plot.title, plot.flavorText, plot.status]);
            console.log("Database response:", response.rows[0]);
            return response.rows[0];
        } catch (error) {
            console.error("Database error:", error);
            throw error;
        }
    }

    async findById(id : number) : Promise<Plot | null> {
        let sql = `SELECT * FROM plots WHERE id = $1`

        const foundPlot = await this.plotDbPool.query(sql, [id]);
        
        if(foundPlot.rowCount != null && foundPlot.rowCount > 0){
            return foundPlot.rows[0];
        }

        return null;
    }

    async findAll() : Promise<Plot[]>{
        const res = await this.plotDbPool.query("SELECT * FROM plots ORDER BY id DESC")
        return res.rows;
    }

    async update(id : number, updates : Partial<Plot>) : Promise<Plot> {
        const keys = Object.keys(updates)
        const values = Object.values(updates)

        const updateStmt = writeUpdateStatetement(keys)

        const sql = `UPDATE plots SET ${updateStmt}, updated_at = NOW() where id = $${keys.length + 1} RETURNING *`

        console.log(`Running SQL stmt: ${sql}`)

        const results = await this.plotDbPool.query(sql, [...values, id])

        return results.rows[0]
    }

    async delete(id : number) : Promise<Boolean>{
        const sql = `DELETE FROM plots WHERE id=$1 RETURNING *`
        const deletePlot = await this.plotDbPool.query(sql, [id])

        if(deletePlot.rows[0]){
            return true;
        }

        return false;
    }
}