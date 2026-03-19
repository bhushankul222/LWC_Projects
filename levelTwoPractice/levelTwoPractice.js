import { LightningElement, wire,track } from 'lwc';
import methods1 from '@salesforce/apex/LevelTwoPractice.methods1';
import methods2 from '@salesforce/apex/LevelTwoPractice.methods2';
import {ShowToastEvent} from 'lightning/platformShowToastEvent';
import { NavigationMixin } from 'lightning/navigation';

export default class LevelTwoPractice extends NavigationMixin(LightningElement) {

    accData;
    errors;
    accountName;
    accNewData;
    newErrors;
    countRec;
    isDisabled = true;


    handleNavigate() {
        // Navigate to a record page (example: Account record)
        @track this.isLoading = true;

        setTimeout(() => {
        this[NavigationMixin.Navigate]({
            type: 'standard__recordPage',
            attributes: {
                recordId: '0015j00000dY3GdAAK', 
                objectApiName: 'Account',
                actionName: 'view'
            }
        });

        this.isLoading = false; // hide spinner after navigation
    }, 1500);
}
    


columns = [

    {
        label : 'Name',
        fieldName : 'Name',
        type : 'text'
    },

    {
        label : 'Industry',
        fieldName : 'Industry',
        type : 'text'
    },

    {
        label : 'Rating',
        fieldName : 'Rating',
        type : 'text'
    }

];



    showAccounts(event) {
        this.countRec = parseInt(event.target.value);
        this.isDisabled = false;
    }

    showAllData() {
        methods2({ recCount: this.countRec })
            .then(result => {
                this.accNewData = result;

                const evt = new ShowToastEvent({
                    title : 'Success',
                    message : 'Show Accounts',
                    variant : 'warning',
                    mode : 'dismissible'
                })
                this.dispatchEvent(evt);
       
            })
            .catch(error => {
                this.newErrors = error;
            });
    }

    m1(event) {
        this.accountName = event.target.value;
    }

    @wire(methods1, { accName: '$accountName' })
    myData({ data, error }) {
        if (data) {
            this.accData = data;
        } else if (error) {
            this.errors = error;
        }
    }
}
