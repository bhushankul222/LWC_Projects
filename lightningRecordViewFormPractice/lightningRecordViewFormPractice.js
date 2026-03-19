import { LightningElement, api } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

import Account from '@salesforce/schema/Account';
import Name from '@salesforce/schema/Account.Name';


export default class LightningRecordViewFormPractice extends LightningElement {

    showSuccessEvt(){
        const evt = new ShowToastEvent({
            title :'Success',
            message :'Account is created',
            variant :'success',
            mode :'dismissibale'

            
        })
        this.dispatchEvent(evt);
    }

    showInfoEvt(){
        const evt = new ShowToastEvent({
            title :'info',
            message :'Account is created',
            variant :'info',
            mode :'sticky'

            
        })
        this.dispatchEvent(evt);
    }

    showErrorEvt(){
        const evt = new ShowToastEvent({
            title :'Success',
            message :'Account is created',
            variant :'error',
            mode :'sticky'

            
        })
        this.dispatchEvent(evt);
    }

    ShowWarningEvt(){
        const evt = new ShowToastEvent({
            title :'Success',
            message :'Account is created',
            variant :'warning',
            mode :'Pester'

            
        })
        this.dispatchEvent(evt);
    }


   


@api objectApiName
@api recordId







}