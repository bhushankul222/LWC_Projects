import { LightningElement, api } from 'lwc';
import OPPORTUNITY from '@salesforce/schema/Opportunity';
import OPPORTUNITYNAME from '@salesforce/schema/Opportunity.Name';
import CLOSEDATE from '@salesforce/schema/Opportunity.CloseDate';
import ACCOUNTNAME from '@salesforce/schema/Opportunity.AccountId';
import STAGE from '@salesforce/schema/Opportunity.StageName';
export default class OppLightningRecordForm extends LightningElement {

@api objectApiName
@api recordId

objectName = OPPORTUNITY
fields = [OPPORTUNITYNAME, CLOSEDATE, ACCOUNTNAME, STAGE]

}