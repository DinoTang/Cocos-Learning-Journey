import { Item } from "./Item";

export class Book implements Item{
    public id: number;
    public title: string;

    private _price: number;
    private _author: string;
    private _numPages: number;

    constructor(id: number, title: string, price: number, author: string, numPages: number){
        this.id = id;
        this.title = title;
        this._price = price;
        this._author = author;
        this._numPages = numPages;
    }

    public get price(): number{
        return this._price;
    }

    public set price(value: number){
        if(value < 0) console.warn("Price không được âm");
        this._price = value;
    }

    public get author(): string{
        return this._author;
    }

    public set author(value: string){
        this._author = value;
    }

    public getInfo(): void{
        console.log("ID: " + this.id + " - Tiêu đề: " + this.title + " - Giá: " 
            + this._price + " - Tác giả: " + this._author + " - Số trang: " + this._numPages);
    }
}