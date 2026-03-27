import { Item } from "./Item";

export abstract class Inventory<T extends Item>{
    public items: T[] = [];

    public abstract addItem(item: T): void;
    public abstract removeItem(id: number): void;
    public abstract getItem(id: number): T | undefined;
    public abstract listItems(): T[];
}