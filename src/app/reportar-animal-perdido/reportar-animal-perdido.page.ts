import {Component, ViewChild} from '@angular/core';
import {IonModal, ToastController} from "@ionic/angular";
import {
  AnimalColorService,
  BreedService,
  GenderAnimalService,
  LifeStageService, LostCaseService,
  SpecieService,
  TypeIdentificationService
} from "../services";
import {
  Filter,
  TypeIdentification,
  Report,
  Specie,
  Breed,
  Gender,
  LifeStage,
  Color,
  LostCase,
  Address, GeoPoint, Cfile
} from "../models";
import {plainToInstance} from "class-transformer";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {getValidationError} from "../helpers";

interface Item {
  text: string;
  value: string;
}

@Component({
  selector: 'app-animales-perdidos',
  templateUrl: 'reportar-animal-perdido.page.html',
  styleUrls: ['reportar-animal-perdido.page.scss'],
  standalone: false
})
export class ReportarAnimalPerdidoPage {

  @ViewChild('modal', { static: true }) modal!: IonModal;

  @ViewChild('modalMap', { static: true }) modalMap!: IonModal;

  filterBreeds : Filter = new Filter({page : 1});
  report : Report = new Report();

  form: FormGroup;


  constructor(
    public identificationService: TypeIdentificationService,
    public specieService : SpecieService,
    public lifeStageService: LifeStageService,
    public breedService: BreedService,
    public genderAnimalService : GenderAnimalService,
    public animalColorService : AnimalColorService,
    public lostCaseService : LostCaseService,
    private toastController: ToastController,
    public fb: FormBuilder
    ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(255)]],
      life_stage_id: ['', [Validators.required]],
      breed_id: ['', [Validators.required]],
      gender_id: ['', [Validators.required]],
      color_id: ['', [Validators.required]],
      type_identifications: ['', [Validators.required]],
      date_lost: ['', [Validators.required]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
      email: ['', [Validators.required, Validators.email]],
      more_information: ['', [Validators.max(255)]],
      lost_case_id: ['', [Validators.required]],
      pictures: ['', [Validators.required]],
      specie_id: ['', [Validators.required]],
      address_id: ['', [Validators.required]]
    });
  }




  selectTypeIdentifications(items: TypeIdentification[]) {
     this.report.setTypeIdentifications(items);
    this.form.patchValue({
      type_identifications: items
    })
  }

  selectSpecie(items: Specie[]) {
      this.filterBreeds.setSpecie(items.length > 0 ? items[0].id : 0)
      this.report.setSpecie(items.length > 0 ? items[0] : null);
    this.form.patchValue({
      specie_id: items.length > 0 ? items[0].id : null
    })
  }

  selectBreed(items: Breed[]) {
    this.report.setBreed(items.length > 0 ? items[0] : null);
    this.form.patchValue({
      breed_id: items.length > 0 ? items[0].id : null
    })
  }

  selectGender(items: Gender[]) {
    this.report.setGender(items.length > 0 ? items[0] : null);
    this.form.patchValue({
      gender_id: items.length > 0 ? items[0].id : null
    })
  }

  selectLifeStage(items: LifeStage[]) {
    this.report.setLifeStage(items.length > 0 ? items[0] : null);
    this.form.patchValue({
      life_stage_id: items.length > 0 ? items[0].id : null
    })
  }

  selectColor(items: Color[]) {
    this.report.setColor(items.length > 0 ? items[0] : null);
    this.form.patchValue({
      color_id: items.length > 0 ? items[0].id : null
    })
  }

  selectLostCase(items: LostCase[]) {
    this.report.setLostCase(items.length > 0 ? items[0] : null);
    this.form.patchValue({
      lost_case_id: items.length > 0 ? items[0].id : null
    })
  }

  closeModalAddress() {
    this.modal.dismiss();
  }

  closeModalMap() {
    this.modalMap.dismiss();
  }

  selectAddress(items: Address) {
    this.report.setAddress(items);
    this.closeModalAddress()
    this.form.patchValue({
      address_id: items.id
    })
  }

  selectedLocation(item: GeoPoint) {
    const address = plainToInstance(Address, {
      geoPoint : item
    })
    this.report.setAddress(address);

    this.form.patchValue({
      address_id: address.id
    })
  }

  async onFilesSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const files = input.files;

    if (!files) return;

    if (files.length > 2) {

      const toast = await this.toastController.create({
        message: 'Solo puedes seleccionar hasta 2 archivos.',
        duration: 2000,        // en milisegundos
        position: 'bottom',    // top | middle | bottom
        color: 'danger',      // success | warning | danger | etc.
      });

      await toast.present();

      input.value = ''; // Resetea el input
      return;
    }

    this.report.setPictureFiles(Array.from(files).map(file => new Cfile({ file})));
  }

  onSubmit() {
    if (this.form.invalid) return;


     const newReport = plainToInstance(Report, {
       ...this.report,
       ...this.form.value,
       pictureFiles: [],
     })

     newReport.setPictureFiles(this.report.pictureFiles!)

    this.report = newReport

  }

  onDateChange(event: any) {
    const date = new Date(event.detail.value);
    const formatted = date.toISOString().split('T')[0]; // "2025-06-01"
    this.form.get('date_lost')?.setValue(formatted);
  }

  protected readonly getValidationError = getValidationError;
}
