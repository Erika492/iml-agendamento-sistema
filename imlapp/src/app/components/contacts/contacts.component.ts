import { Component, OnInit } from '@angular/core';

declare var google: any; 

@Component({
  selector: 'app-contacts',
  templateUrl: './contacts.component.html',
  styleUrls: ['./contacts.component.css']
})
export class ContactsComponent implements OnInit {
  map!: google.maps.Map;

  ngOnInit() {
    this.initMap();
  }

  initMap() {
    const myLatLng = {
      lat: -9.963177680969238,
      lng: -67.81908416748047
    };

    const mapElement = document.getElementById('map');
    if (mapElement) {
      this.map = new google.maps.Map(mapElement, {
        zoom: 17,
        center: myLatLng,
        fullscreenControl: false,
        zoomControl: true,
        streetViewControl: true
      });

      new google.maps.Marker({
        position: myLatLng,
        map: this.map,
        title: 'My location'
      });
    }
  }
}
