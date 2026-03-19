import { LightningElement, track } from 'lwc';
import getAccounts from '@salesforce/apex/AccountController.getAccounts';

export default class LazyLoading extends LightningElement {




    @track accounts = [];
    limit = 5;
    offset = 0;

    connectedCallback() {
        this.loadAccounts();
    }

    loadAccounts() {
        getAccounts({ limitSize: this.limit, offsetSize: this.offset })
            .then(result => {
                this.accounts = [...this.accounts,...result];
                this.offset += this.limit;
            })
            .catch(error => {
                console.error(error);
            });
    }

    handleLoadMore() {
        this.loadAccounts();
    }
}
