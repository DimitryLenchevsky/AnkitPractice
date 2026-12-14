import { LightningElement, api } from 'lwc';

export default class EditContactRecord extends LightningElement {

    @api conRecordId;

    handleSuccess() {
        this.closeModal();
    }

    closeModal() {
        let closeModalEvent = new CustomEvent('closemodal');
        this.dispatchEvent(closeModalEvent);
    }
    
}