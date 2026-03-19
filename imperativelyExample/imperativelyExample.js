import { LightningElement } from 'lwc';
import getRecords from '@salesforce/apex/ImperativeExample.getRecords';

export default class ImperativelyExample extends LightningElement {

   
        accData;
     errors;
        recCount;
        isButtonDisabled = true;
       

columns = [

    {
        label : 'Account Name',
        fieldName :  'Name',
        type : 'text'
    },

    
    {
        label : 'Industry',
        fieldName :  'Industry',
        type : 'text'
    },

    
    {
        label : 'Rating',
        fieldName :  'Rating',
        type : 'text'
    },

    
    {
        label : 'Phone',
        fieldName :  'Phone',
        type : 'text'
    }
]



        acceptRecords(event) {
            this.recCount = parseInt(event.target.value);  
            this.isButtonDisabled = false
        }
    
        
        showData() {
            
    
            getRecords({ recCount: this.recCount }) 
                .then(result => {
                    this.accData = result;
                  
                })
                .catch(error => {
                    this.errors = error;
              
                });
        }
}