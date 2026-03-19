import { LightningElement } from 'lwc';

export default class MyParentComponent extends LightningElement {

   myChildMessage ;
    showDetails = false

name = 'Bhushan Kalsarpe'
job = 'Sr. Salesforce developer'
handle = 'LWC, Apex,Trigger'
companyTotalBudget = '10 LPA'

m1(){
this.showDetails= true;
}



hideMethod(event){
    this.showDetails = false;
    this.myChildMessage = event.detail.info;
}

}