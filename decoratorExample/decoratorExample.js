import { LightningElement } from 'lwc';

export default class DecoratorExample extends LightningElement {

    parentVar;

    handlingdecoraror(event){
   
       this.parentVar = this.template.querySelector('c-child-decorator').message;

    }

    handliMessa()
    {
        this.parentVar = this.template.querySelector('c-child-decorator').Wpiu();  
    }
}