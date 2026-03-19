import { LightningElement, track } from 'lwc';

export default class Calculator extends LightningElement {
    @track currentValue = '';

    appendValue(event) {
        const value = event.target.dataset.value;
        this.currentValue += value;
    }

    clear() {
        this.currentValue = '';
    }

    calculate() {
        try {
            this.currentValue = eval(this.currentValue).toString();
        } catch (e) {
            this.currentValue = 'Error';
        }
    }
}