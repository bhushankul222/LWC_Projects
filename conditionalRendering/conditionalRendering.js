import { LightningElement } from 'lwc';

export default class ConditionalRendering extends LightningElement {

    Duration = "5"
    CourseName = "Fullstack Salesforce Development"
    Showdetails = false


    m1(){
        this.Showdetails = true
    }

    m2(){
        this.Showdetails = false
    }
}