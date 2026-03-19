import { LightningElement } from 'lwc';
import {ShowToastEvent} from 'lightning/platformShowToastEvent';
export default class ToastEventExample extends LightningElement {


    successEvt(){
const evt = new ShowToastEvent({
    title : 'Success Mesage' ,
    message : 'This is a success message' ,
    variant : 'success' ,
    mode : 'dismissable'
})
this.dispatchEvent(evt);
}

inforEvt(){
    const evt = new ShowToastEvent({
        title : 'info Mesage' ,
        message : 'This is a info message' ,
        variant : 'info' ,
        mode : 'pester'
    })
    this.dispatchEvent(evt);
    }

    errorEvt(){
        const evt = new ShowToastEvent({
            title : 'error Mesage' ,
            message : 'This is a error message' ,
            variant : 'error' ,
            mode : 'pester'
        })
        this.dispatchEvent(evt);
        }

        warrningEvt(){
            const evt = new ShowToastEvent({
                title : 'warniing Mesage' ,
                message : 'This is a warnong message' ,
                variant : 'warning' ,
                mode : 'sticky'
            })
            this.dispatchEvent(evt);
            }





}