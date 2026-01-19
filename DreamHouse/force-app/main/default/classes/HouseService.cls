public with sharing class HouseService {
    @AuraEnabled(cacheable=true)
    public static List<House__c> getHouses() {
        try {
            return [
                SELECT Id, 
                       Name, 
                       Address__c, 
                       City__c, 
                       State__c, 
                       Zip__c, 
                       Price__c, 
                       Owner.Name
                FROM House__c 
                WHERE Address__c != null 
                AND City__c != null
                AND State__c != null
                ORDER BY Name
                LIMIT 50
            ];
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    }
}
