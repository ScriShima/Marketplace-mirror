export type IPostCodeContainerStateLoading = {
  posCodes: boolean;
  addressLoading: boolean;
};

export type IPostcodeRespnse = {
  addresses: Array<{
    address: string;
  }>;
  postcodes: Array<{
    post_code: string;
  }>;
};

export interface PostCodeContainerState {
  loading: IPostCodeContainerStateLoading;
  error: { posCodes: any; addressError: any };
  allAddresses: Array<{
    address: string;
  }>;
  postCodesresponse: IPostcodeRespnse;
}
