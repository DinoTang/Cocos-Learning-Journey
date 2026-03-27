import { Item } from "./Item";

export class Magazine implements Item{
    public id: number;
    public title: string;

    private _price: number;
    private _issueNumber: number;
    private _month: number;

    constructor(id: number, title: string, price: number, issueNumber: number, month: number){
        this.id = id;
        this.title = title;
        this._price = price;
        this._issueNumber = issueNumber;
        this._month = month;
    }

    public get price(): number{
        return this._price;
    }

    public set price(value: number){
        if(value < 0) console.error("Price không được âm");
        this._price = value;
    }

    public get issueNumber(): number{
        return this.issueNumber;
    }

    public set issueNumber(value: number){
        if(value <= 0) console.error("Issue Number không được âm");
    }

     
    public getInfo(): void{
        console.log("ID: " + this.id + " - Tiêu đề: " + this.title + " - Giá: " 
            + this._price + " - Số phát hành: " + this._issueNumber + " - Tháng: " + this._month);
    }
}