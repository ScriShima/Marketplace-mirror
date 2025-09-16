import React, { useEffect, useState } from 'react';
import { View, Image, Share, SectionList, Text } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { FormattedMessage } from 'components/FormattedMessage';
import { fontSizes } from 'theme';
import { ActionButton } from 'components/ActionButton';
import { useDispatch, useSelector } from 'react-redux';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FlatList } from 'react-native-gesture-handler';
import { loadState } from 'utils/localStorage';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useAuthHelperSlice } from 'containers/AuthHelper/slice';
import { AuthHelperState, IUser } from 'containers/AuthHelper/slice/types';
import AnimatedCheckbox from 'react-native-checkbox-reanimated';
import CheckboxRow from 'components/CheckboxRow';
import { translate } from 'i18n';
import messages from '../messages';
import { ActivityIndicator } from 'react-native-paper';

const CommunicationPreferences: React.FC<
  ICommunicationPreferencesProps
> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const { actions, selectors } = useAuthHelperSlice();
  const user = useSelector(selectors.user) as IUser;
  let isLoading = useSelector(selectors.loading) as AuthHelperState['loading'];
  const {
    email_appointments_optin,
    email_marketing_optin,
    email_notifications_enabled,
    email_other_optin,
    email_purchases_optin,
    sms_notifications_enabled,
    sms_marketing_optin,
    sms_appointments_optin,
  } = user || {};
  console.log(email_appointments_optin);
  const initialOptions = [
    {
      sys: 'email_appointments_optin',
      title: 'Email appointments',
      value: !!Number(email_appointments_optin),
      type: 'Email',
    },
    {
      sys: 'email_marketing_optin',
      title: 'Email marketing',
      value: !!Number(email_marketing_optin),
      type: 'Email',
    },
    {
      sys: 'email_notifications_enabled',
      title: 'Email notifications',
      value: !!Number(email_notifications_enabled),
      type: 'Email',
    },
    {
      sys: 'email_other_optin',
      title: 'Email other',
      value: !!Number(email_other_optin),
      type: 'Email',
    },
    {
      sys: 'email_purchases_optin',
      title: 'Email purchase',
      value: !!Number(email_purchases_optin),
      type: 'Email',
    },
    {
      sys: 'sms_notifications_enabled',
      title: 'SMS notifications',
      value: !!Number(sms_notifications_enabled),
      type: 'SMS',
    },
    {
      sys: 'sms_marketing_optin',
      title: 'SMS marketing',
      value: !!Number(sms_marketing_optin),
      type: 'SMS',
    },
    {
      sys: 'sms_appointments_optin',
      title: 'SMS appointments',
      value: !!Number(sms_appointments_optin),
      type: 'SMS',
    },
  ];
  const [options, setOptions] = useState(initialOptions);

  function changeOption(item: { sys: string; title: string; value: boolean }) {
    setOptions(
      options.map((el) => {
        if (el.sys === item.sys) el.value = item.value;
        return el;
      }),
    );
    // here just changing existing item to a new one (there is definetly a better way, but im not codeWars genius)
  }

  function onSubmit() {
    const data = {};
    options.forEach((item) => {
      data[item.sys] = Number(item.value).toString();
    });
    dispatch(
      actions.updateProfile({
        ...data,
      }),
    );
  }

  const optionSections = options.reduce((acc, item) => {
    const indexOfSection = acc.findIndex((el) => el.title === item.type);
    if (indexOfSection === -1) {
      acc.push({ title: item.type, data: [item] });
    } else acc[indexOfSection].data.push(item);
    return acc;
  }, []);

  return (
    <>
      <SectionList
        contentContainerStyle={{
          paddingHorizontal: theme.space.s,
          marginTop: theme.space.s,
        }}
        sections={optionSections}
        renderSectionHeader={({ section: { title } }) => (
          <FormattedMessage
            customFontFamily="POPPINS_BOLD"
            style={[styles.sectionTitle]}>
            {title}
          </FormattedMessage>
        )}
        renderItem={({ item }) => (
          <CheckboxRow onPress={changeOption} {...item}></CheckboxRow>
        )}
      />
      <ActionButton
        loading={isLoading.updateProfile}
        disabled={isLoading.updateProfile}
        onPress={() => onSubmit()}
        buttonStyle={{ marginHorizontal: theme.space.s }}
        title={translate(
          messages.submitButton.scope,
          messages.submitButton.options,
        )}></ActionButton>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  sectionTitle: {
    fontSize: theme.fontSizes.large,
  },
}));
export interface ICommunicationPreferencesProps {}
export default CommunicationPreferences;
