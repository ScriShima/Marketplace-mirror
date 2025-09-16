import { translate } from 'i18n';
import messages from 'screens/AccountScreen/messages';
import * as yup from 'yup';

export const schema = yup.object().shape({
  email: yup
    .string()
    .required(
      translate(messages.emailRequired.scope, messages.emailRequired.options),
    )
    .email(
      translate(messages.emailInvalid.scope, messages.emailInvalid.options),
    ),
  password: yup
    .string()
    .required(
      translate(
        messages.PasswordRequired.scope,
        messages.PasswordRequired.options,
      ),
    )
    .min(
      8,
      translate(messages.PasswordLength.scope, messages.PasswordLength.options),
    ),
});
