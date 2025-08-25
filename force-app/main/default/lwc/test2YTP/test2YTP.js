import { LightningElement, api, wire } from 'lwc';
import { getRecord } from 'lightning/uiRecordApi';

const YOUTUBE_FIELD = 'Training_Badge__c.YouTubeID__c';
const FIELDS = [YOUTUBE_FIELD];

export default class Test2YTP extends LightningElement {
  @api recordId;

  videoId;

  @wire(getRecord, { recordId: '$recordId', fields: FIELDS })
  wiredRecord({ error, data }) {
    if (data) {
      this.videoId = data.fields.YouTubeID__c?.value || 'h5ZyhrhNDX0';
    } else if (error) {
      console.error('Error loading record:', error);
      this.videoId = 'h5ZyhrhNDX0';
    }
  }

  get videoUrl() {
    return `https://www.youtube.com/embed/${this.videoId}`;
  }
}
