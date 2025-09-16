export type ICurrency = {
  prefix: string;
  suffix: string;
  code: string;
};

export interface CurrencyContainerState {
  error: { getCurrency: any };
  loading: { getCurrency: boolean };
  currency: ICurrency;
}
