import { LightningElement } from 'lwc';

export default class Calculator extends LightningElement {







    totalExpense = 0;
    numberOfPeople = 1;
    perPersonExpense = null;

    handleExpenseChange(event) {
        this.totalExpense = parseFloat(event.target.value);
    }

    handlePeopleChange(event) {
        this.numberOfPeople = parseInt(event.target.value, 10);
    }

    calculateSplit() {
        if (this.numberOfPeople > 0) {
            const amount = this.totalExpense / this.numberOfPeople;
            this.perPersonExpense = amount.toFixed(2);
        } else {
            this.perPersonExpense = 'Invalid number of people';
        }
    }
}