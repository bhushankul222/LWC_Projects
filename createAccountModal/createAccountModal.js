import { LightningElement, wire } from 'lwc';
import createAccountsWithChildren from '@salesforce/apex/CricketerAccountHelper.createAccountsWithChildren';
import { getObjectInfo } from 'lightning/uiObjectInfoApi';
import { getPicklistValues } from 'lightning/uiObjectInfoApi';
import ACCOUNT_OBJECT from '@salesforce/schema/Account';
import TYPE_FIELD from '@salesforce/schema/Account.Type';
import { CurrentPageReference } from 'lightning/navigation';

export default class CreateAccountFromCricketers extends LightningElement {
  selectedType = '';
  cricketerIds = [];
  message = '';
  accountTypeOptions = [];

  @wire(CurrentPageReference)
  getStateParameters(currentPageReference) {
    if (currentPageReference?.state?.c__recordIds) {
      this.cricketerIds = currentPageReference.state.c__recordIds.split(',');
    }
  }

  @wire(getObjectInfo, { objectApiName: ACCOUNT_OBJECT })
  objectInfo;

  @wire(getPicklistValues, {
    recordTypeId: '$objectInfo.data.defaultRecordTypeId',
    fieldApiName: TYPE_FIELD
  })
  wiredAccountTypeOptions({ data, error }) {
    if (data) {
      this.accountTypeOptions = data.values;
    } else if (error) {
      console.error('Error loading Account Type picklist:', error);
    }
  }

  handleTypeChange(event) {
    this.selectedType = event.detail.value;
  }

  handleCreate() {
    if (!this.selectedType || this.cricketerIds.length === 0) {
      this.message = 'Select a type and ensure Cricketers are selected.';
      return;
    }

    createAccountsWithChildren({
      cricketerIds: this.cricketerIds,
      accountType: this.selectedType
    })
      .then(() => {
        this.message = 'Accounts and child Cricketers created successfully.';
      })
      .catch(error => {
        this.message = 'Error occurred.';
        console.error(error);
      });
  }
}