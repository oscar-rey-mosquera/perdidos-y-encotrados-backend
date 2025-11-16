import {AfterViewInit, Component, EventEmitter, Input, OnInit, Output, output} from '@angular/core';
import * as L from 'leaflet';
import 'leaflet-control-geocoder';
import {Address, GeoPoint} from "../../../models";
import {instanceToPlain, plainToInstance} from "class-transformer";

@Component({
  selector: 'app-map',
  templateUrl: './map.component.html',
  styleUrls: ['./map.component.scss'],
})
export class MapComponent  implements AfterViewInit {
  private map: L.Map | undefined;
  @Output() location = new EventEmitter<GeoPoint>();
  @Input() currentLocation: GeoPoint | undefined | null;

  @Output() closing = new EventEmitter<void>();


  private initMap(): void {
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'assets/leaflet/marker-icon-2x.png',
      iconUrl: 'assets/leaflet/marker-icon.png',
      shadowUrl: 'assets/leaflet/marker-shadow.png',
    });

    this.map = L.map('map').setView([4.60971, -74.08175], 13); // Bogotá

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
    }).addTo(this.map);



   if (this.currentLocation) this.addMarker(this.currentLocation);

    // Agregar control de búsqueda
    // @ts-ignore (porque Leaflet no tiene los tipos de este plugin por defecto)
  const geocoder =  L.Control.geocoder({
      defaultMarkGeocode: true,
      geocodingQueryParams: {
        viewbox: '-74.136,4.815,-74.045,4.498', // Bogotá bounding box
        bounded: 1,
      }
    }).addTo(this.map);

    setTimeout(() => {
      this.map?.invalidateSize();
    }, 300);

    geocoder.on('markgeocode', (e: any) => {
      const latlng = e.geocode.center;
      const address = e.geocode.name; // Dirección en texto legible

       const geoPoint: GeoPoint = plainToInstance(GeoPoint, {...latlng, addressName: address});

       this.location.emit(geoPoint);
       // this.closing.emit();
    });

  }

  ngAfterViewInit(): void {
    this.initMap();
  }

  addMarker(location: GeoPoint): void {
    const locationLatLng = L.latLng(location.lat, location.lng);


    this.map?.setView(locationLatLng, 100);

    if(!this.map) return;

    L.marker(locationLatLng)
      .addTo(this.map)
      .bindPopup(location.addressName,  {
        maxWidth: 300,  // ancho máximo (px)
        minWidth: 100,  // ancho mínimo (opcional)
        maxHeight: 300, // alto máximo (opcional)
        autoPan: true,  // que se ajuste al viewport si es necesario
      })
      .openPopup(
       locationLatLng
      );
  }

}
