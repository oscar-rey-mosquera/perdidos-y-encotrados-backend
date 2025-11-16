import {Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {IonicModule} from "@ionic/angular";
import {LocationService, NeighborhoodService, CardinalDirectionService, TypeTrackService,} from "../../../services";
import {SelectComponent} from "../select/select.component";
import {Address, CardinalDirection, Filter, Location, Neighborhood, TypeTrack} from "../../../models";
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {getValidationError} from "../../../helpers";
import {SelectRemoteComponent} from "../select-remote/select-remote.component";
import {NgIf} from "@angular/common";
import {instanceToPlain, plainToInstance} from "class-transformer";

@Component({
  selector: 'app-address',
  templateUrl: './address.component.html',
  styleUrls: ['./address.component.scss'],
  imports: [
    IonicModule,
    ReactiveFormsModule,
    SelectRemoteComponent,
    NgIf
  ]
})
export class AddressComponent implements OnInit   {

  public neighborhoodFilter :Filter = new Filter({page : 1, pageSize : 50});

  @Input() currentAddress?: Address|null = new Address();

  @Output() selectedAddress = new EventEmitter<Address>();

  @Output() closing = new EventEmitter<void>();

  public address: Address = new Address();
  public locations : Location[] = []
  public form : FormGroup;
  @ViewChild('btnForm') btnForm?: ElementRef;

  constructor(
    public locationService: LocationService,
    public neighborhoodService: NeighborhoodService,
    public cardinalDirectionService: CardinalDirectionService,
    public typeTrackService : TypeTrackService,
    private fb: FormBuilder
  ) {

    this.form = fb.group({
      neighborhood_id: [null, [Validators.required]],
      type_track_id: [null, [Validators.required]],
      main_road_number: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
      secondary_road_number: ['', [Validators.required, Validators.max(255)]],
      main_cardinal_direction_id : [null, [Validators.required]],
      property_number : ['', [Validators.required]],
      more_detail : ['', [Validators.max(255)]],
    })
  }

  selectedLocation (locations : Location[]) : void {
       this.neighborhoodFilter.setLocation(locations.length > 0 ? locations[0].id : 0)
       this.locations = locations;
       this.address.setLocation(locations.length > 0 ? locations[0] : null);
  }

  ngOnInit(): void {

    this.address = this.currentAddress ? this.currentAddress : this.address
    this.form.patchValue(instanceToPlain(this.address))
  }

  onSubmit() {
    if (this.form.invalid) return

    this.selectedAddress.emit(plainToInstance(Address, {
      ...this.address,
      ...this.form.value
    }))

  }

  emitClosing() {
    this.closing.emit();
  }

  selectedNeighborhood (neighborhood : Neighborhood[]) : void {
     const model = neighborhood.length > 0 ? neighborhood[0] : null
      this.address.setNeighborhood(model);
      this.form.patchValue({
        neighborhood_id : model?.id,
      })
  }


  selectedTypeTrack (typeTrack : TypeTrack[]) : void {
    const model = typeTrack.length > 0 ? typeTrack[0] : null
    this.address.setTypeTrack(model);
    this.form.patchValue({
      type_track_id : model?.id
    })
  }


  selectedCardinalDirection (cardinalDirection : CardinalDirection[]) : void {
    const model = cardinalDirection.length > 0 ? cardinalDirection[0] : null
    this.address.setMainCardinalDirection(cardinalDirection.length > 0 ? cardinalDirection[0] : null);
    this.form.patchValue({
      main_cardinal_direction_id : model?.id
    })
  }


  protected readonly getValidationError = getValidationError;
  protected readonly parseInt = parseInt;
}
