import { LightningElement } from 'lwc';
import CreateContactNew from '@salesforce/apex/CreateContactWithNavigation.CreateContactNew';
import {ShowToastEvent} from 'lightning/platformShowToastEvent';
import {NavigationMixin} from 'lightning/navigation';

export default class CreateContact extends NavigationMixin(LightningElement) {

firstNamePro;
lastNamePro;
phonePro;
emailPro;
isLoading = false;

    firstName(event){
        this.firstNamePro = event.target.value
    }

    lastName(event){
        this.lastNamePro = event.target.value
    }


    phoneNumber(event){
        this.phonePro = event.target.value
    }

    emailAddress(event){
        this.emailPro = event.target.value
    }


    restData(){
        this.firstNamePro =''
        this.lastNamePro =''
        this.phonePro =''
        this.emailPro =''
    }

    saveRecord(){

        this.isLoading = true;

        CreateContactNew({
            FirstName : this.firstNamePro,
            LastName : this.lastNamePro,
            Phone : this.phonePro,
            Email : this.emailPro 
        })

       
        

        .then(result =>{
            this.restData();
            this.isLoading = false;

            const evt = new ShowToastEvent({
                title : 'Contact Record Insertion',
                message : 'Contact insert Successfully',
                variant : 'success',
                mode : 'dismissible'
            });
            this.dispatchEvent(evt);



            this[NavigationMixin.Navigate]({

                type: 'standard__recordPage',
                attributes: {
                    recordId : result,
                    objectApiName : 'Contact',
                    actionName : 'view'
                }
            });

            console.log('result'+result);
        })


        .catch(error =>{

            this.isLoading = false;

            const evt = new ShowToastEvent({
                title : 'Error',
                message : 'Error',
                variant : 'error',
                mode : 'dismissible'
            });
            this.dispatchEvent(evt);   

        })
    }




}