import { LightningElement, track } from 'lwc';

export default class KosftfirstLWC extends LightningElement {


    interest = 'coding'

    @track
Studentinfo = {
    name: 'Kamlesh' ,
    phone: '122' ,
    City: 'Hydrabad'
}

m1(event){
    this.Studentinfo.City = event.target.value;
}

m2(event){
    this.interest = event.target.value;
}

}