import { LightningElement, wire } from 'lwc';
import WirePropertyWithPar from '@salesforce/apex/WirePropertyWithParams.WirePropertyWithPar';


export default class WithParameterProperty extends LightningElement {

accountName;
accData
errors

m1(event){
    this.accountName = event.target.value;
}

@wire (WirePropertyWithPar, { accName : '$accountName' })
myAccount({data , error}){
    if(data){
        this.accData = data;

    }

    if(error){
        this.errors = error;
    }
}




}