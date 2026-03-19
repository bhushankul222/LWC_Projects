import { LightningElement } from 'lwc';

export default class KSoftCalculator extends LightningElement {
num1
num2
result

m1(event){
    this.num1 = event.target.value;
}

m2(event){
    this.num2 = event.target.value;
}

add(){
    this.result = parseInt(this.num1) + parseInt(this.num2);
}

mul(){
    this.result = parseInt(this.num1) * parseInt(this.num2);
}

div(){
    this.result = parseInt(this.num1) / parseInt(this.num2);
}

sub(){
    this.result = parseInt(this.num1) - parseInt(this.num2);
}

}