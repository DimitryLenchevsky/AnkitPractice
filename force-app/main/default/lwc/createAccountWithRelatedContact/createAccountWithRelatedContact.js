import { LightningElement, wire } from 'lwc';
import { getObjectInfo, getPicklistValues } from "lightning/uiObjectInfoApi";
import ACCOUNT_OBJECT from "@salesforce/schema/Account";
import INDUSTRY_FIELD from "@salesforce/schema/Account.Industry";

export default class CreateAccountWithRelatedContact extends LightningElement {

    accountName;
    industry;
    lastName;
    email;
    industryOptions = [];
    isLoading = false;
    accountRecordTypeId;
    error;

    @wire(getObjectInfo, { objectApiName: ACCOUNT_OBJECT })
    results({ error, data }) {
        if (data) {
            this.accountRecordTypeId = data.defaultRecordTypeId;
            this.error = undefined;
        } else if (error) {
            this.error = error;
            this.accountRecordTypeId = undefined;
        }
    }

    @wire(getPicklistValues, { recordTypeId: "$accountRecordTypeId", fieldApiName: INDUSTRY_FIELD })
    picklistResults({ error, data }) {
        if (data) {
            this.industryOptions = data.values;
            this.error = undefined;
        } else if (error) {
            this.error = error;
            this.industryOptions = undefined;
        }
    }

    handleInputChange(event) {
        const field = event.target.name;
        const value = event.target.value;
        this[field] = value;
    }

    sumbitHandler(event) {
        let isValid = this.validateUserInput();
    }

    validateUserInput() {
        let isValid = true;
        let elements = this.template.querySelectorAll('lightning-input');
        elements.forEach(currentItem => {
            if (!currentItem.checkValidity()) {
                currentItem.reportValidity();
                isValid = fale;
            }
        });

        return isValid;
    }
}