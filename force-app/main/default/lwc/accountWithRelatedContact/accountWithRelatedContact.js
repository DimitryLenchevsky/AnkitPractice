import { LightningElement, wire } from 'lwc';
import { refreshApex } from "@salesforce/apex";
import { deleteRecord } from 'lightning/uiRecordApi';
import getAccounts from '@salesforce/apex/AccountWithRelatedContactController.getAccounts';
import getRelatedContacts from '@salesforce/apex/AccountWithRelatedContactController.getRelatedContacts';

const ACTIONS = [
    { label: 'Edit', name: 'Edit' },
    { label: 'Delete', name: 'Delete' }
];

const COLUMNS = [
    { label: 'First Name', fieldName: 'FirstName' },
    { label: 'Last Name', fieldName: 'LastName' },
    { label: 'Email', fieldName: 'Email', type: 'email' },
    { label: 'Phone', fieldName: 'Phone', type: 'phone' },
    { type: 'action', typeAttributes: { rowActions: ACTIONS } },
];

export default class AccountWithRelatedContact extends LightningElement {

    accountOptions = [];
    contacts = [];
    error;
    selectedAccountId;
    columns = COLUMNS;
    displayModal = false;
    conRecordId = null;

    @wire(getAccounts)
    getAccountResult({data, error}) {
        if (data) {
            this.accountOptions = data.map(currentItem => ({
                label: currentItem.Name,
                value: currentItem.Id
            }));
        } else if (error) {
            this.error = error;
            console.error('Error occured fetching Account: ', error)
        }
    }

    @wire(getRelatedContacts, { accountId: '$selectedAccountId' })
    getContacts(result) {
        this.wiredContactsResult = result;

        const { data, error } = result;

        if (data) {
            this.contacts = data;
        } else if (error) {
            this.error = error;
            console.error('Error occurred fetching Contacts: ', error);
        }
    }

    handleChange(event) {
        this.selectedAccountId = event.detail.value;
    }

    handleRowAction(event) {
        const action = event.detail.action;
        const row = event.detail.row;
        switch (action.name) {
            case 'Edit':
                this.editContact(row);
                break;
            case 'Delete':
                this.deleteContact(row);
                break;
        }
    }

    editContact(row) {
        this.displayModal = true;
        this.conRecordId = row.Id;
    }

    async deleteContact(row) {
        try {
            await deleteRecord(row.Id);
        } catch (error) {
            this.error = error;
            console.error(error);
        }
        
    }

    async closeModal(event) {
        this.displayModal = false;
        this.conRecordId = null;
        await refreshApex(this.wiredContactsResult);
    }
}