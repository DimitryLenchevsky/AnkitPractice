public without sharing class OpportynitiesTriggerHelper {

    public static void beforeDelete(List<Opportunity> oldOpportunityList) {

        Set<Id> opportunityWithRelatedActivity = new Set<Id>();
        for (Opportunity opp : [SELECT Id, (SELECT Id FROM Tasks), (SELECT Id FROM Events) FROM Opportunity WHERE Id IN :oldOpportunityList]) {
            List<Task> taskList = opp.Tasks;
            List<Event> eventList = opp.Events;
            if (!taskList.isEmpty() || !eventList.isEmpty()) {
                opportunityWithRelatedActivity.add(opp.Id);
            }
        }

        for (Opportunity opp : oldOpportunityList) {
            if (opportunityWithRelatedActivity.contains(opp.Id)) {
                opp.addError('You can not delete Opportunity with Tasks and Events');
            }
        }
    }
}