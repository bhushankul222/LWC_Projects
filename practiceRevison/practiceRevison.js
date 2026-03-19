import { LightningElement, track, api } from 'lwc';
import Account from '@salesforce/schema/Account';
import Name from '@salesforce/schema/Account.Name';



export default class PracticeRevison extends LightningElement {

    




@api objectApiName
@api recordId

Name = Name

detail= 'tyu'

@track
stdInfo= {
    city: 'pune',
    college:'Brtu'
}

p1(event){
  this.detail =  event.target.value;
}

p2(event){
    this.stdInfo.college =  event.target.value;
  }


showDetails = false
   
Name = 'Salim' 
City = 'Bhandara'
College = 'BDCOE'



    m3(){
        this.showDetails = true

    }

    m4(){
        this.showDetails = false

    }




    num1 
    num2 
    result

    m5(event){
       this.num1 = event.target.value
    }

    m6(event){
        this.num2 = event.target.value
    }

    addition(){
        this.result = parseInt(this.num1) + parseInt(this.num2)
    }

StudentName = ['Raj','sham','gyan','dyan'];


}