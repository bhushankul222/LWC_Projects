import { LightningElement, api, wire, track } from 'lwc';
import getTaskStatusPicklistValues from '@salesforce/apex/OpportunityTaskController.getTaskStatusPicklistValues';
import createChildAndTasks from '@salesforce/apex/OpportunityTaskController.createChildAndTasks';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { getRecord } from 'lightning/uiRecordApi';

export default class OpportunityListViewAction extends LightningElement {
    @api recordId;
    @track selectedStatus;
    @track showModal = false;
    @track picklistValues = [];
    @track selectedOpportunityIds = [];

    @api
    open(ids) {
        this.selectedOpportunityIds = ids;
        this.showModal = true;
        this.fetchStatusPicklist();
    }

    fetchStatusPicklist() {
        getTaskStatusPicklistValues()
            .then(data => {
                this.picklistValues = data.map(value => ({ label: value, value }));
            })
            .catch(error => {
                this.showToast('Error', 'Failed to load status values', 'error');
            });
    }

    handleStatusChange(event) {
        this.selectedStatus = event.detail.value;
    }

    handleSubmit() {
        createChildAndTasks({ opportunityIds: this.selectedOpportunityIds, taskStatus: this.selectedStatus })
            .then(() => {
                this.showToast('Success', 'Child Opportunities and Tasks created.', 'success');
                this.showModal = false;
            })
            .catch(error => {
                this.showToast('Error', error.body.message, 'error');
            });
    }

    showToast(title, message, variant) {
        this.dispatchEvent(new ShowToastEvent({ title, message, variant }));
    }

    closeModal() {
        this.showModal = false;
    }
}