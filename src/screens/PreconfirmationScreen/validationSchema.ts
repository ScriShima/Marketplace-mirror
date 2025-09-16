import { translate } from 'i18n';
import * as yup from 'yup';
import messages from './messages';
const phoneRegExp =
  /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;

export const schema = yup.object().shape({
  email: yup
    .string()
    .required(
      translate(messages.emailRequired.scope, messages.emailRequired.options),
    )
    .email(
      translate(messages.emailInvalid.scope, messages.emailInvalid.options),
    ),
  name: yup
    .string()
    .required(
      translate(messages.nameRequired.scope, messages.nameRequired.options),
    ),
  phone: yup
    .string()
    .matches(phoneRegExp, 'Phone number is not valid')
    .required(
      translate(messages.phoneRequired.scope, messages.phoneRequired.options),
    ),
});
