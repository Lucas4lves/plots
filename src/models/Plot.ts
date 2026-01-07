export enum PlotStatus{
    ToDo = "To Do",
    InProgress = "In Progress",
    Blocked = "Blocked"
}

export interface Plot {
    id: number;
    title: string; 
    flavorText: string;
    status: PlotStatus;
    createdAt: Date;
    updatedAt : Date;
}

export interface PlotCreateRequest {
    title: string; 
    flavorText: string;
    status: string;
}

