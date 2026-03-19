import { LightningElement } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';

export default class PlayerSearchFilters extends NavigationMixin(LightningElement) {
    CreateCricketers(){
        
        this[NavigationMixin.Navigate]({
            type: 'standard__objectPage',
            attributes: {
                objectApiName: 'Cricketer__c',
                actionName: 'new'
            }
        })
    }


}