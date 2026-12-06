public without sharing class ContactControllerForEmailAndPhone {
    
    @AuraEnabled(cacheable=true)
    public static List<Contact> getContacts() {
        List<Contact> contactList = [SELECT Id, FirstName, LastName, Email, Phone FROM COntact WHERE Email != null OR Phone != null];

        return contactList;
    }

    @AuraEnabled(cacheable=true)
    public static Contact getContact(String contactId) {
        List<Contact> contact = [SELECT Id, FirstName, LastName, Email, Phone FROM COntact WHERE Id = :contactId LIMIT 1];

        return contact[0];
    }
}