import { translate } from 'i18n';
import messages from './messages';
import * as yup from 'yup';
const phoneRegExp = /^[+]*[(]{0,1}[0-9]{1,3}[)]{0,1}[-\s\./0-9]{8,14}$/g;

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
  surname: yup.string(),
  phone: yup
    .string()
    .matches(phoneRegExp, 'Phone number is not valid')
    .required(
      translate(messages.phoneRequired.scope, messages.phoneRequired.options),
    ),
});
