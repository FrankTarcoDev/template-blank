import { FormDataModel } from "@comercial/shared/models/form-data.model";

export class ImportaBankOperations extends FormDataModel {

    cuenta?:string;
    periodo?:number;
    mes?:number;
    tipo?:number;
}