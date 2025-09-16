import { translate } from 'i18n';
import * as yup from 'yup';
import messages from '../../messages';

export const schema = yup.object().shape({
  value: yup.lazy((value) =>
    value === ''
      ? yup
        .string()
        .required(
          translate(
            messages.valueRequired.scope,
            messages.valueRequired.options,
          ),
        )
      : yup.number().min(5, 'Minimum 5'),
  ),
});
