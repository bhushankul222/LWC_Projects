import { LightningElement, wire } from 'lwc';
import getAccRecords from '@salesforce/apex/WireAProperty.getAccRecords';



export default class WireAProperty extends LightningElement {




@wire(getAccRecords) 
accData

}