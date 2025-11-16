import {Expose, Type} from 'class-transformer';
import {GeoPoint} from "./geo-point.model";
import {Neighborhood} from "./neighborhood.model";
import {TypeTrack} from "./type-track.model";
import {CardinalDirection} from "./cardinal-direction.model";
import {Location} from "./location.model";

export class Address {
  id: number = 0;

  @Type(() => GeoPoint)
  geoPoint: GeoPoint | null = null;

  @Expose({ name: 'neighborhood_id' })
  neighborhoodId: number | null = null;

  @Expose({ name: 'type_track_id' })
  typeTrackId: number | null = null;

  @Expose({ name: 'main_road_number' })
  mainRoadNumber: string | null = null;

  @Expose({ name: 'main_cardinal_direction_id' })
  mainCardinalDirectionId: number | null = null;

  @Expose({ name: 'secondary_road_number' })
  secondaryRoadNumber: string | null = null;

  @Expose({ name: 'property_number' })
  propertyNumber: number | null = null;

  @Expose({ name: 'more_detail' })
  moreDetail: string | null = null;

  @Expose({ name: 'created_at' })
  createdAt: string = '';

  @Expose({ name: 'updated_at' })
  updatedAt: string = '';

  @Type(() => Neighborhood)
  neighborhood: Neighborhood|null = null

  @Type(() => TypeTrack)
  typeTrack: TypeTrack|null = null

  @Type(() => CardinalDirection)
  mainCardinalDirection: CardinalDirection|null = null

  @Expose({ name: 'location' })
  @Type(() => Location)
  location: Location|null = null


  get fullAddress(): string {

    const via = this.typeTrack?.name || ''; // Ej: "Calle"
    const main = this.mainRoadNumber !== null ? this.mainRoadNumber : '';
    const cardinal = this.mainCardinalDirection?.name || '';
    const secondary = this.secondaryRoadNumber ? this.secondaryRoadNumber : '';
    const property = this.propertyNumber !== null ? this.propertyNumber : '';
    const detail = this.moreDetail ? ` ${this.moreDetail}` : '';

    // Construir dirección tipo: Calle 66 Sur # 19A-45 Apto 201
    const address = `${via} ${main}${cardinal ? ' ' + cardinal : ''} # ${secondary}-${property}${detail}`;
    return address.trim();
  }

  get fullAddressAndLocation(): string {
    if(this.geoPoint) return this.geoPoint.addressName;
    return this.fullAddress
  }

   isValidAddress(): boolean {
    return (
      this.typeTrackId !== null &&
      this.mainRoadNumber !== null &&
      this.mainCardinalDirectionId !== null &&
      this.secondaryRoadNumber !== null &&
      this.propertyNumber !== null
    );
  }

  setNeighborhood(neighborhood: Neighborhood|null): void {
    this.neighborhood = neighborhood;
    this.neighborhoodId = neighborhood?.id ?? null;
  }

  setTypeTrack(typeTrack: TypeTrack|null): void {
    this.typeTrack = typeTrack;
    this.typeTrackId = typeTrack?.id ?? null;
  }

  setMainCardinalDirection(cardinalDirection: CardinalDirection|null): void {
    this.mainCardinalDirection = cardinalDirection;
    this.mainCardinalDirectionId = cardinalDirection?.id ?? null;
  }

  setLocation(location: Location|null): void {
    this.location = location;
  }
}
