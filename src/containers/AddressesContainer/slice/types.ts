export type IAddress = {
  id?: string | null;
  client_id: string | null;
  order_address_id: string | null;
  name: string | null;
  surname: string | null;
  phone: string | null;
  email: string | null;
  company: string | null;
  country_code: string | null;
  state: string | null;
  city: string | null;
  address: string | null;
  postcode: string | null;
  is_billing_address: string | null;
  is_shipping_address: string | null;
  is_deleted: string | null;
};

export type IAddressList = Array<IAddress>;

export interface AddressesContainerState {
  loading: {
    getAddresses: boolean;
    addAddress: boolean;
    updateAddress: boolean;
    deleteAddress: boolean;
  };
  error: {
    getAddresses: any;
    addAddress: any;
    updateAddress: any;
    deleteAddress: any;
  };
  addresses: IAddressList;
}
