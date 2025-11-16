import { Expose, Type } from 'class-transformer';
import { Color } from './color.model';
import { Gender } from './gender.model';
import { Specie } from './specie.model';
import {Breed} from './breed.model';
import {TypeIdentification} from "./type-identification.model";
import {LifeStage} from "./life-stage.model";
import {LostCase} from "./lost-case.model";
import {Address} from "./address.model";
import {Cfile} from "./cfile.model";

export class Report {
  id: number = 0;
  name: string = '';

  @Expose({ name: 'specie_id' })
  specieId: number = 0;

  @Expose({ name: 'life_stage_id' })
  lifeStageId: number = 0;

  @Expose({ name: 'breed_id' })
  breedId: number = 0;

  @Expose({ name: 'gender_id' })
  genderId: number = 0;

  @Expose({ name: 'color_id' })
  colorId: number = 0;

  @Expose({ name: 'date_lost' })
  dateLost: string = '';

  @Expose({ name: 'date_view' })
  dateView: string | null = null;

  email: string = '';
  phone: string = '';

  @Expose({ name: 'lost_case_id' })
  lostCaseId: number = 0;

  @Expose({ name: 'more_information' })
  moreInformation: string = '';

  @Expose({ name: 'user_id' })
  userId: number = 0;

  @Expose({ name: 'address_id' })
  addressId: number|null = null;

  @Expose({ name: 'status_id' })
  statusId: number = 0;

  @Expose({ name: 'parent_animal_report_id' })
  parentAnimalReportId: number | null = null;

  @Expose({ name: 'pictures' })
  pictures: any = null;

  @Expose({ name: 'pictures_animal_found' })
  picturesAnimalFound: any = null;

  @Expose({ name: 'created_at' })
  createdAt: string = '';

  @Expose({ name: 'updated_at' })
  updatedAt: string = '';

  @Type(() => Color)
  color?: Color|null = null;

  @Type(() => Gender)
  gender?: Gender|null = null;

  @Type(() => Specie)
  specie?: Specie|null = null;

  @Type(() => Breed)
  breed?: Breed|null = null;

  @Type(() => Array<TypeIdentification>)
  typeIdentifications?: TypeIdentification[]|null = null;

  @Type(() => LifeStage)
  lifeStage?: LifeStage|null = null;

  @Type(() => LostCase)
  lostCase?: LostCase|null = null;


  @Type(() => Address)
  address?: Address|null = null;

  @Type(() => Cfile)
  pictureFiles?: Cfile[]|null = null;


  setColor(color: Color|null) {
    this.color  = color;
  }

  setTypeIdentifications(typeIdentifications: TypeIdentification[]|null) {
    this.typeIdentifications = typeIdentifications;
  }

  setGender(gender: Gender|null) {
    this.gender = gender;
  }

  setSpecie(specie: Specie|null) {
    this.specie = specie;
  }

  setBreed(breed: Breed|null) {
    this.breed = breed;
  }

  setLifeStage(lifeStage: LifeStage|null) {
    this.lifeStage = lifeStage;
  }

  setLostCase(lostCase: LostCase|null) {
    this.lostCase = lostCase;
  }

  setAddress(address: Address|null) {
    this.address = address;
    this.addressId = address?.id ?? null;
  }

  setPictureFiles(pictureFiles: Cfile[]|null) {
    this.pictureFiles = pictureFiles;
  }


}
