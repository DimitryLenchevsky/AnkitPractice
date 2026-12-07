trigger OpportynitiesTrigger on Opportunity (before delete) {

    if (Trigger.isBefore) {
        if (Trigger.isDelete) {
            OpportynitiesTriggerHelper.beforeDelete(Trigger.old);
        }
    }

}