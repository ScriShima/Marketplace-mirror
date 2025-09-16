export const scope = 'app.screen.ForgotPassword';

const messages = {
  forgotPasswordNoQuestion: {
    scope: `${scope}.forgotPassword`,
    options: {
      defaultValue: 'Forgot password',
    },
  },
  enterYourRegistered: {
    scope: `${scope}.enterYourRegistered`,
    options: {
      defaultValue:
        'Enter your email address below and check your inbox for a link to set a new password',
    },
  },
  email: {
    scope: `${scope}.email`,
    options: {
      defaultValue: 'Email address',
    },
  },
  passwordReset: {
    scope: `${scope}.passwordReset`,
    options: {
      defaultValue: 'Great, an email is now winging its way to you with instructions about how to get a new password. If you can’t see it in your inbox, don’t forget to check your junk folder – sometimes our messages get a bit lost. While you wait, why not have a look around and explore the rest of our app?',
    }
  }
};

export default messages;
