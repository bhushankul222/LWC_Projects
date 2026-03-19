import { LightningElement, api } from 'lwc';
import Account from '@salesforce/schema/Account';
export default class LightningRecodEditForm extends LightningElement {

    @api recordId;
    @api objectApiName;
}