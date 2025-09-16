export interface ForgotPasswordState {
  loading: {
    getMyPassword: boolean;
  };
  error: { getMyPassword: any };
}
