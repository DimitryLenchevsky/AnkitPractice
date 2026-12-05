public without sharing class ContactControllerForEmailAndPhone {
    
    @AuraEnabled(cacheable=true)
    public static List<Contact> getContacts() {
        List<Contact> contactList = [SELECT Id, Name, Email, Phone FROM COntact WHERE Email != null OR Phone != null];

        return contactList;
    }
}