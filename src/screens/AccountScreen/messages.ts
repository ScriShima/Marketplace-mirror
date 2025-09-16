export const scope = 'app.screen.AccountScreen';

const messages = {
  dontHavAccount: {
    scope: `${scope}.dontHavAccount`,
    options: {
      defaultValue: 'Dont Have an account?',
    },
  },
  alreadyHavAccount: {
    scope: `${scope}.alreadyHavAccount`,
    options: {
      defaultValue: 'Already Have an account?',
    },
  },
  fillInYourInfo: {
    scope: `${scope}.fillInYourInfo`,
    options: {
      defaultValue: 'Fill In your Info',
    },
  },
  signUpWithSocialMedia: {
    scope: `${scope}.signUpWithSocialMedia`,
    options: {
      defaultValue: 'Sign up with Social Media',
    },
  },
  checkoutAsGuest: {
    scope: `${scope}.checkoutAsGuest`,
    options: {
      defaultValue: 'Checkout as guest',
    },
  },
  bookFaster: {
    scope: `${scope}.bookFaster`,
    options: {
      defaultValue: 'Book faster with signing in',
    },
  },
  loginWithSocialMedia: {
    scope: `${scope}.loginWithSocialMedia`,
    options: {
      defaultValue: 'Login with Social Media',
    },
  },
  verify: {
    scope: `${scope}.verify`,
    options: {
      defaultValue: 'Verify',
    },
  },
  viewProfile: {
    scope: `${scope}.viewProfile`,
    options: {
      defaultValue: 'Profile',
    },
  },
  myAppointments: {
    scope: `${scope}.myAppointments`,
    options: {
      defaultValue: 'My Appointments',
    },
  },
  myAddresses: {
    scope: `${scope}.myAddresses`,
    options: {
      defaultValue: 'My Addresses',
    },
  },
  logout: {
    scope: `${scope}.logout`,
    options: {
      defaultValue: 'Log out',
    },
  },
  enterPassword: {
    scope: `${scope}.enterPassword`,
    options: {
      defaultValue: 'Enter your password',
    },
  },
  enterPostCode: {
    scope: `${scope}.enterPostCode`,
    options: {
      defaultValue: 'Enter your post code',
    },
  },
  enterCity: {
    scope: `${scope}.enterCity`,
    options: {
      defaultValue: 'Enter your city',
    },
  },
  agreeToReceiveMarketing: {
    scope: `${scope}.agreeToReceiveMarketing`,
    options: {
      defaultValue:
        'I agree to receive marketing notifications with offers and news',
    },
  },
  agreeToPolicy: {
    scope: `${scope}.agreeToPolicy`,
    options: {
      defaultValue:
        'I agree to the Privacy Policy, Terms of Use and Terms of Service',
    },
  },
  enterPhone: {
    scope: `${scope}.enterPhone`,
    options: {
      defaultValue: 'Enter your Phone',
    },
  },
  enterEmail: {
    scope: `${scope}.enterEmail`,
    options: {
      defaultValue: 'Enter your Email',
    },
  },
  enterEmailAndPass: {
    scope: `${scope}.enterEmailAndPass`,
    options: {
      defaultValue: 'Enter your email & password',
    },
  },
  enterEmailNamePhone: {
    scope: `${scope}.enterEmailNamePhone`,
    options: {
      defaultValue: 'Enter your email, name & phone',
    },
  },
  enterFirstName: {
    scope: `${scope}.enterFirstName`,
    options: {
      defaultValue: 'Enter your First Name',
    },
  },
  enterSurName: {
    scope: `${scope}.enterSurName`,
    options: {
      defaultValue: 'Enter your Surname',
    },
  },
  signUp: {
    scope: `${scope}.signUp`,
    options: {
      defaultValue: 'Sign up',
    },
  },
  login: {
    scope: `${scope}.login`,
    options: {
      defaultValue: 'Login',
    },
  },
  register: {
    scope: `${scope}.register`,
    options: {
      defaultValue: 'Register',
    },
  },
  signIn: {
    scope: `${scope}.signIn`,
    options: {
      defaultValue: 'Login',
    },
  },
  signInAsGuest: {
    scope: `${scope}.signInAsGuest`,
    options: {
      defaultValue: 'Login as guest',
    },
  },
  rememberMe: {
    scope: `${scope}.rememberMe`,
    options: {
      defaultValue: 'Remember Me',
    },
  },
  loginToClincSoft: {
    scope: `${scope}.loginToClincSoft`,
    options: {
      defaultValue: 'Login to OOOT.com',
    },
  },
  registerToClincSoft: {
    scope: `${scope}.registerToClincSoft`,
    options: {
      defaultValue: 'Register to OOOT.com',
    },
  },
  email: {
    scope: `${scope}.email`,
    options: {
      defaultValue: 'Email',
    },
  },
  name: {
    scope: `${scope}.name`,
    options: {
      defaultValue: 'First Name',
    },
  },
  surname: {
    scope: `${scope}.surname`,
    options: {
      defaultValue: 'Last Name',
    },
  },
  phone: {
    scope: `${scope}.phone`,
    options: {
      defaultValue: 'Phone',
    },
  },
  emailRequired: {
    scope: `${scope}.emailRequired`,
    options: {
      defaultValue: 'Email Required',
    },
  },
  nameRequired: {
    scope: `${scope}.nameRequired`,
    options: {
      defaultValue: 'Name field is required',
    },
  },
  phoneRequired: {
    scope: `${scope}.phoneRequired`,
    options: {
      defaultValue: 'Phone is required',
    },
  },
  PasswordRequired: {
    scope: `${scope}.PasswordRequired`,
    test: 'password required succes',
    options: {
      defaultValue: 'Password Required',
    },
  },
  PasswordLength: {
    scope: `${scope}.PasswordLength`,
    test: 'PasswordLength succes',
    options: {
      defaultValue: 'Password must be at least 8 characters',
    },
  },
  PasswordChecker: {
    scope: `${scope}.PasswordChecker`,
    test: `password cehckers succes`,
    options: {
      defaultValue:
        'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character',
    },
  },
  emailInvalid: {
    scope: `${scope}.emailInvalid`,
    options: {
      defaultValue: 'Invalid email format',
    },
  },
  forgotPassword: {
    scope: `${scope}.forgotPassword`,
    options: {
      defaultValue: 'Forgot password?',
    },
  },
  forgotPasswordNoQuestion: {
    scope: `${scope}.forgotPasswordNoQuestion`,
    options: {
      defaultValue: 'Forgot password',
    },
  },
  password: {
    scope: `${scope}.password`,
    options: {
      defaultValue: 'Password',
    },
  },
  postCode: {
    scope: `${scope}.postCode`,
    options: {
      defaultValue: 'Post Code',
    },
  },
  city: {
    scope: `${scope}.city`,
    options: {
      defaultValue: ' City',
    },
  },
  enterAddress: {
    scope: `${scope}.enterAddress`,
    options: {
      defaultValue: 'Address',
    },
  },
  streetFlatNum: {
    scope: `${scope}.streetFlatNum`,
    options: {
      defaultValue: 'Street',
    },
  },
  country: {
    scope: `${scope}.country`,
    options: {
      defaultValue: 'Country',
    },
  },
  enterCountry: {
    scope: `${scope}.enterCountry`,
    options: {
      defaultValue: 'Enter your country',
    },
  },
};

export default messages;
