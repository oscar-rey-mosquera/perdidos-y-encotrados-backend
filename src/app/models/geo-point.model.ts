import {Expose} from "class-transformer";

export class GeoPoint {
  lat: number = 0; // latitud
  lng: number = 0; // longitud
  addressName: string = '';
}
