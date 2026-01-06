export interface Plot {
    id: number;
    title: string; 
    flavorText: string;
    status: string;
    createdAt: Date;
    updatedAt : Date;
}

export interface PlotCreateRequest {
    title: string; 
    flavorText: string;
    status: string;
}