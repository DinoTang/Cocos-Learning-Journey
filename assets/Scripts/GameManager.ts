import { _decorator, Component } from 'cc';
import { Book } from './Book';
import { BookInventory } from './BookInventory';

const { ccclass } = _decorator;

@ccclass('GameManager')
export class GameManager extends Component {

    start() {
        const bookInv = new BookInventory();

        const b1 = new Book(1, "TS Basic", 10, "Khanh", 100);
        const b2 = new Book(2, "OOP Advanced", 20, "An", 200);

        bookInv.addItem(b1);
        bookInv.addItem(b2);

        bookInv.listItems();
    }
}