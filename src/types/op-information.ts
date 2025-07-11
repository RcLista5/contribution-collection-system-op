// ----------------------------------------------------------------------

export type IOpInformationsData = {
  opInformations: IOpInformationItem[];
};

// export type IOpInformationFilters = {
//   rating: string;
//   gender: string[];
//   category: string;
//   colors: string[];
//   priceRange: number[];
// };

export type IOpInformationTableFilters = {
  first_name: string[];
  last_name: string[];
};

export interface IOpInformationItem {
  data_id: number;
  dni: string;
  name: string;
  email: string;
  phone_number: string;
  mobile_number: string;
  president_signature: File;
  president_signature_url: string;
  president_name: string;
  president_position: number;
  president_dni: string;
  status: boolean;
}
export interface IEditOpInformationItem extends IOpInformationItem {
  data_id: number;
}

export interface IOpInformationDetails extends IEditOpInformationItem, IOpInformationItem {
  opInformation_type_description: string;
  photo_url: string;
}

export interface IOpInformationStore {
  opInformationData: IOpInformationDetails | null;
  opInformationList: IOpInformationDetails[];
  loading: boolean;
  error: string | null;
}
