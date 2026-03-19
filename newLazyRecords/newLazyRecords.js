import { LightningElement,track } from 'lwc';
import getAccounts from '@salesforce/apex/AccountController.getAccounts';



export default class NewLazyRecords extends LightningElement {

    @track accounts = [];
    Limit = 5;
    offset = 0;

    connectedCallback(){
        this.loadAccounts();
    }

    loadAccounts(){
    getAccounts({ limitSize: this.Limits, offsetSize: this.offset })
    .then(result => {
        this.accounts = [...this.accounts,...result]
        this.offset += this.Limit;
    })

    .catch(error => {
        console.error(error);
    })
    }

    loaddata(){
        this.loadAccounts();
    }

}