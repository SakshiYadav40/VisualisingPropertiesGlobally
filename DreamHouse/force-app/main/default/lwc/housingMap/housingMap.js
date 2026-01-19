import { LightningElement, track } from 'lwc';
import getHouses from '@salesforce/apex/HouseService.getHouses';

export default class HousingMap extends LightningElement {
    @track mapMarkers = [];
    @track error = '';
    @track isLoading = true;

    connectedCallback() {
        this.loadHouses();
    }

    loadHouses() {
        getHouses()
            .then(result => {
                this.isLoading = false;
                if (result && result.length > 0) {
                    this.mapMarkers = result.map(house => {
                        return {
                            location: {
                                Street: house.Address__c,
                                City: house.City__c,
                                State: house.State__c
                            },
                            title: house.Name, // appears bold on hover
                            description: 
                                 `Price: ${house.Price__c || 'N/A'}`,
                                
                                 icon: 'standard:home'
                        };
                    });
                }
            })
            .catch(error => {
                this.isLoading = false;
                this.error = error.body?.message || 'Could not load houses';
            });
    }
}
