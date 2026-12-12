import { LightningElement, wire } from 'lwc';
import getAccounts from '@salesforce/apex/AccountWithRelatedContactController.getAccounts';
import getRelatedContacts from '@salesforce/apex/AccountWithRelatedContactController.getRelatedContacts';

export default class AccountWithRelatedContact extends LightningElement {

    accountOptions = [];
    contacts = [];
    error;
    selectedAccountId;

    @wire(getAccounts)
    getAccountResult({data, error}) {
        if (data) {
            console.log('DATA: ', JSON.stringify(data));
            this.accountOptions = data.map(currentItem => ({
                label: currentItem.Name,
                value: currentItem.Id
            }));
            console.log('THIS.accountOptions: ', JSON.stringify(this.accountOptions));
        } else if (error) {
            this.error = error;
            console.error('Error occured fetching Account: ', error)
        }
    }

    @wire(getRelatedContacts, { accountId: '$selectedAccountId'})
    getContacts({data, error}) {
        if (data) {
            console.log('Contacts: ', JSON.stringify(data));
            this.contacts = data;
        } else if (error) {
            this.error = error;
            this.error = error;
            console.error('Error occured fetching Contacts: ', error)
        }
    }

    handleChange(event) {
        this.selectedAccountId = event.detail.value;
    }

}