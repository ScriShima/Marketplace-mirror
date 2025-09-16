export interface PaymentContainerState {
  paymentIntent: { id: string | null; client_secret: string };
  cards: Array<{
    id: string;
    brand: string | null;
    last4: string;
    // object: string;
    // address_city: string | null;
    // address_country: string | null;
    // address_line1: string | null;
    // address_line1_check: string | null;
    // address_line2: string | null;
    // address_state: string | null;
    // address_zip: string | null;
    // address_zip_check: string | null;
    // country: string | null;
    // customer: string | null;
    // cvc_check: string | null;
    // dynamic_last4: string | null;
    // exp_month: number;
    // exp_year: number;
    // fingerprint: string | null;
    // funding: string | null;
    // metadata: any;
    // name: string | null;
    // tokenization_method: string | null;
  }>;
  selectedCard: string;
  paymentMethod: 'card' | 'banking' | 'paypal' | 'voucher' | 'cash' | 'myCards';
  loading: {
    paymentIntent: boolean;
    cards: boolean;
    addCard: boolean;
    stripeApiKey: boolean;
    removeCard: boolean;
    paymentDeposit: boolean;
    mypayment: boolean;
    balance: boolean;
    getloyaltyPoints: boolean;
  };
  error: {
    paymentIntent: any;
    cards: any;
    addCard: any;
    stripeApiKey: any;
    removeCard: any;
    paymentDeposit: any;
    mypayment: any;
    balance: any;
    getloyaltyPoints: any;
  };
  balance: number;
  removeCardLoading: boolean;
  stripeApiKey: string;
  loyaltyPoints: string;
  mypayments: Array<{
    id: string | null;
    object: string | null;
    amount: number;
    amount_capturable: number;
    amount_details: Array<{
      tip: Array<{}>;
    }>;
    amount_received: number;
    application: string | null;
    application_fee_amount: string | null;
    automatic_payment_methods: string | null;
    canceled_at: string | null;
    cancellation_reason: string | null;
    capture_method: string | null;
    charges: Array<{
      object: string | null;
      data: Array<{}>;
      has_more: boolean;
      total_count: number;
      url: string | null;
    }>;
    client_secret: string | null;
    confirmation_method: string | null;
    created: number;
    currency: string | null;
    customer: string | null;
    description: string | null;
    invoice: string | null;
    last_payment_error: string | null;
    livemode: boolean;
    metadata: {
      is_used: string | null;
    };
    next_action: string | null;
    on_behalf_of: string | null;
    payment_method: string | null;
    payment_method_options: Array<{
      card: Array<{
        installments: string | null;
        mandate_options: string | null;
        network: string | null;
        request_three_d_secure: string | null;
      }>;
    }>;
    payment_method_types: Array<[card: any]>;
    processing: string | null;
    receipt_email: string | null;
    review: string | null;
    setup_future_usage: string | null;
    shipping: string | null;
    source: string | null;
    statement_descriptor: string | null;
    statement_descriptor_suffix: string | null;
    status: string | null;
    transfer_data: string | null;
    transfer_group: string | null;
  }>;
}
