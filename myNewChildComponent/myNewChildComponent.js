import { LightningElement,api } from 'lwc';

export default class MyNewChildComponent extends LightningElement {
 
    @api budget 

    current = '4 LPA'
    expectedPackage = '9 LPA'
    

    m2() {
        const myEvent = new CustomEvent('hide',{
            detail : {
                info:'hi component'
            }
        });
           
        this.dispatchEvent(myEvent);
    }
    

}