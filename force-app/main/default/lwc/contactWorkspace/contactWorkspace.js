import { LightningElement, wire } from 'lwc';
import getContacts from '@salesforce/apex/ContactControllerForEmailAndPhone.getContacts';

const COLUMNS = [
    { label: 'First Name', fieldName: 'FirstName' },
    { label: 'Last Name', fieldName: 'LastName' },
    { label: 'Phone', fieldName: 'Phone', type: 'phone' },
    { label: 'Email', fieldName: 'Email', type: 'Email' },
];

export default class ContactWorkspace extends LightningElement {

    selectedContactId;
    columns = COLUMNS;

    @wire(getContacts) contacts;

    get isRecordAvailable() {
        return this.contacts.data && this.contacts.data.length > 0;
    }

    handleSelectedRow(event) {
        const selectedRows = event.detail.selectedRows;

        if (selectedRows.length > 0) {
            console.log(selectedRows[0]);
            this.selectedContactId = selectedRows[0].Id;
        }
    }


}