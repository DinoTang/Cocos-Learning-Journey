import { Book } from "./Book";
import { Inventory } from "./Inventory";

export class BookInventory extends Inventory<Book> {

    constructor() {
        super();
    }

    public addItem(item: Book): void {
        this.items.push(item);
        console.log("Added Book:", item.getInfo());
    }

    public removeItem(id: number): void {
        this.items = this.items.filter(book => book.id !== id);
        console.log(`Removed Book with id = ${id}`);
    }

    public getItem(id: number): Book | undefined {
        return this.items.find(book => book.id === id);
    }

    public listItems(): Book[] {
        console.log("=== Book Inventory ===");
        this.items.forEach(book => {
            console.log(book.getInfo());
        });
        return this.items;
    }
}