import { LightningElement, wire } from 'lwc';
import getAccRecords from '@salesforce/apex/WireAProperty.getAccRecords';
export default class WireAFunction extends LightningElement {


    accData
    errors

    @wire(getAccRecords)
   MyAccounts({data,error}){
    if(data){
        this.accData = data 
    }

    if(error){
        this.errors = error 
    }
}
}