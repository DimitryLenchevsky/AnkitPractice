import { LightningElement, api, wire } from 'lwc';
import getContact from '@salesforce/apex/ContactControllerForEmailAndPhone.getContact';

export default class ContactDetail extends LightningElement {
    @api contactId;

     @wire(getContact, { contactId: '$contactId' })
        contact;
}