import { LightningElement , api } from 'lwc';
import CONTACT from '@salesforce/schema/Contact';
import NAME from '@salesforce/schema/Contact.name';
import PHONE from '@salesforce/schema/Contact.phone';
import LEADSOURCE from '@salesforce/schema/Contact.LeadSource';
import EMAIL from '@salesforce/schema/Contact.email';
import ACCOUNTID from '@salesforce/schema/Contact.AccountId';
export default class RecordForm extends LightningElement {

    @api recordId;
    @api objectApiName;

ObjectName = CONTACT;
fields = [NAME ,PHONE ,LEADSOURCE ,EMAIL ,ACCOUNTID ]

m1(){
    
}

}