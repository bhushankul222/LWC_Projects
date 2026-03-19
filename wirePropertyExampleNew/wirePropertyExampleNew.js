import { LightningElement,wire } from 'lwc';
import WireProperty from '@salesforce/apex/WireAPropertyClass.WireProperty';

export default class WirePropertyExampleNew extends LightningElement {

    accData
    errors
    /*
    @wire(getAccRecords) 
    accData
    */
    
    @wire(WireProperty)
    myAccount(data,error){
    
    if(data){
    this.accData = data
    }
    else(error){
        this.errors = error
    }
    }
}