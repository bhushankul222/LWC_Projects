import { LightningElement,api } from 'lwc';

export default class ChildDecorator extends LightningElement {
    @api message = 'Hellow vyu';


    @api
    Records(){
        this.message = 'uio';
        return this.message;
    }

    
}