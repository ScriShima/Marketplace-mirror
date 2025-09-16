import * as yup from 'yup';

export const schema = yup.object().shape({
  country_code: yup.string().required('Country Code is required'),
  // .max(3, 'Country Code is too long'),
  city: yup.string().required('City is required'),
  address: yup.string().required('Address is required'),
  postcode: yup.string().required('Post Code is required'),
});
