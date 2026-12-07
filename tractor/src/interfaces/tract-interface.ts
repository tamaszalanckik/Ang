export interface TractInterface {
    id: string;
    identifier: string;
    vin: string;
    model: string;
    purchase_date: string;
}

export interface TractPayload {
    identifier: string;
    vin: string;
    model: string;
    purchase_date: string;
}