import { LightningElement } from 'lwc';

export default class TemplateLooping extends LightningElement {

showdetails = false

m1(){
    this.showdetails = true

    console.log('sucess the m1');
}

StudentList = ['Raj' , 'Kamal', 'Dhon', 'Anuj']

}