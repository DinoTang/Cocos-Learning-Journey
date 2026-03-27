import { Magazine } from "./Magazine";
import { Inventory } from "./Inventory";

export class MagazineInventory extends Inventory<Magazine> {

    constructor() {
        super();
    }

    public addItem(item: Magazine): void {
        this.items.push(item);
        console.log("Added Magazine:", item.getInfo());
    }

    public removeItem(id: number): void {
        this.items = this.items.filter(mag => mag.id !== id);
        console.log(`Removed Magazine with id = ${id}`);
    }

    public getItem(id: number): Magazine | undefined {
        return this.items.find(mag => mag.id === id);
    }

    public listItems(): Magazine[] {
        console.log("=== Magazine Inventory ===");
        this.items.forEach(mag => {
            console.log(mag.getInfo());
        });
        return this.items;
    }
}