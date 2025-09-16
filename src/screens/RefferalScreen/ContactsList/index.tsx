import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useReferalContainerSlice } from 'containers/ReferalContainer/slice';
import { ReferalLink, Refferal } from 'containers/ReferalContainer/slice/types';
import { FormattedMessage } from 'components/FormattedMessage';
import useTheme from 'hooks/useTheme';
import messages from '../messages';
import { translate } from 'i18n';
import { useCurrencyContainerSlice } from 'containers/CurrencyContainer/slice';
import { ICurrency } from 'containers/CurrencyContainer/slice/types';
import Contacts, { Contact } from 'react-native-contacts';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import AnimatedCheckbox from 'react-native-checkbox-reanimated';
import { ActionButton } from 'components/ActionButton';
import { Share } from 'react-native';
import { PermissionsAndroid } from 'react-native';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { SCREENS } from 'navigators/constants';
import email from 'react-native-email';
import Mailer from 'react-native-mail';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { openSmsUrl } from 'utils/functions';
import { openComposer } from 'react-native-email-link';

export const ContactsList: React.FC<IContactsListProps> = ({}) => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const styles = makeStyles();

  const [contacts, setContacts] = useState<Contact[]>([]);
  const [contactsChecked, setContactsChecked] = useState<string[]>([]);
  const [contactsToShow, setContactsToShow] = useState<Contact[]>([]);
  const [localKeyword, setLocalKeyword] = useState('');

  const { actions: navigationActions } = useNavigationProviderSlice();
  const { selectors } = useReferalContainerSlice();
  const referalData = useSelector(selectors.link) as ReferalLink;

  const referralBodyToSend = `${translate(
    messages.inviteText.scope,
    messages.inviteText.options,
  )}\n${referalData.referralLink}\n\nYour bonus code is - ${
    referalData.referralCode
  }`;

  const handleEmail = async (emails: string[]) => {
    const to = Array.isArray(emails) ? emails.join(',') : emails; // string or array of email addresses
    try {
      await openComposer({
        to,
        subject: 'OOOT.com',
        body: referralBodyToSend,
      });
    } catch (error) {
      console.error('Error opening email composer:', error);
      // Handle any errors
    }
  };

  useEffect(() => {
    onEndReached();
  }, [localKeyword]);

  const onEndReached = useCallback(() => {
    const keywordFilteredContacts = localKeyword?.length
      ? contacts.filter((item) => {
          const numbersIncludes = item?.phoneNumbers?.some(
            (number) =>
              number.label.includes(localKeyword) ||
              number.number.includes(localKeyword),
          );
          return (
            numbersIncludes ||
            item.displayName.includes(localKeyword) ||
            item.givenName.includes(localKeyword) ||
            item.middleName.includes(localKeyword)
          );
        })
      : contacts;

    let page = Math.round(contactsToShow.length / 10);

    if (!page) page = 0;
    const newContactsToShow = keywordFilteredContacts.slice(0, page * 10 + 10);

    console.log(newContactsToShow.length);

    setContactsToShow(newContactsToShow);
  }, [contactsToShow, localKeyword]);

  const handlePhone = async (phones: string[]) => {
    return openSmsUrl(phones.join(','), referralBodyToSend);
  };

  async function getMyLink() {
    if (!contactsChecked?.length) return;

    const checkedContacts = contactsToShow.filter((item) =>
      contactsChecked.includes(item.recordID),
    );

    let emailSend: string[] = [];
    let phoneSend: string[] = [];

    checkedContacts.forEach(async (contact) => {
      if (contact.emailAddresses?.length) {
        emailSend = emailSend.concat(
          contact.emailAddresses.map((item) => item.email),
        );
      } else {
        phoneSend = phoneSend.concat(
          contact.phoneNumbers.map((item) => item.number),
        );
      }
    });
    if (phoneSend.length) await handlePhone(phoneSend);
    if (emailSend.length) await handleEmail(emailSend);

    // dispatch(
    //   navigationActions.navigate({
    //     screen: SCREENS.MODAL_OK as never,
    //     params: {
    //       title: 'Friends are sucessfully invited!',
    //     },
    //   }),
    // );
  }

  function loadContacts() {
    try {
      PermissionsAndroid.requestMultiple([
        PermissionsAndroid.PERMISSIONS.WRITE_CONTACTS,
        PermissionsAndroid.PERMISSIONS.READ_CONTACTS,
      ]).then((a) => {
        if (Object.values(a).some((item) => item !== 'granted')) return;
        Contacts?.getAll().then((contacts) => {
          // Alert.alert(contacts.map((item) => item.givenName).join(','));

          const filteredContacts = contacts
            .filter(
              (item) =>
                (item.givenName || item.familyName || item.displayName) &&
                (item.emailAddresses?.length || item.phoneNumbers?.length),
            )
            .sort((a, b) => {
              const aName = a.givenName || a.familyName || a.displayName;
              const bName = b.givenName || b.familyName || b.displayName;

              if (aName < bName) {
                return -1;
              }
              if (aName > bName) {
                return 1;
              }
              return 0;
            });
          setContacts(filteredContacts);
          let newContactsToShow = [...filteredContacts];
          newContactsToShow.length = 10;

          setContactsToShow(newContactsToShow);
        });
      });
    } catch (e) {
      Alert.alert(e);
    }
  }

  // useEffect(() => {
  //   loadContacts();
  // }, []);

  function onPress(id: string) {
    if (contactsChecked.includes(id))
      return setContactsChecked(contactsChecked.filter((item) => item !== id));

    setContactsChecked([...contactsChecked.filter((item) => item !== id), id]);
  }

  return (
    <>
      <ActionButton
        disabled={!contactsChecked.length}
        onPress={() => {
          getMyLink();
        }}
        title={
          translate(messages.sendInvite.scope, messages.sendInvite.options) +
          ` (${contactsChecked.length})`
        }
        buttonStyle={styles.sendInviteButton}
      />
      <FlatList
        ListEmptyComponent={() => {
          return (
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                marginTop: theme.space.s,
              }}>
              <ActionButton
                title="Load contacts"
                onPress={loadContacts}></ActionButton>
            </View>
          );
        }}
        maxToRenderPerBatch={8}
        onEndReached={({ distanceFromEnd }) => {
          onEndReached();
        }}
        contentContainerStyle={{
          paddingBottom: theme.space.s + theme.insets.bottom + 50,
        }}
        stickyHeaderIndices={[0]}
        ListHeaderComponent={
          <>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                backgroundColor: theme.colors.background,
              }}>
              <FormattedMessage
                style={{
                  textAlign: 'left',
                  fontSize: theme.fontSizes.small,
                  paddingHorizontal: theme.space.s,
                }}>
                {translate(messages.contacts.scope, messages.contacts.options)}:{' '}
              </FormattedMessage>
              <FormattedMessage
                style={{
                  textAlign: 'left',
                  fontSize: theme.fontSizes.small,
                  paddingHorizontal: theme.space.s,
                }}>
                {translate(messages.invites.scope, messages.invites.options)}:{' '}
                {contactsChecked.length}
              </FormattedMessage>
            </View>
            <View style={styles.searchBar}>
              <TextInput
                value={localKeyword}
                onChangeText={(value) => {
                  setLocalKeyword(value);
                }}
                style={{
                  color: theme.colors.textColor,
                  padding: 10,
                  width: '80%',
                }}
                placeholder={translate(
                  messages.searchPlaceHolder.scope,
                  messages.searchPlaceHolder.options,
                )}
                placeholderTextColor="grey"
                editable
              />

              <FontAwesome
                name="search"
                style={{ padding: 15 }}
                size={20}
                color={theme.colors.secondary}
              />
            </View>
          </>
        }
        data={contactsToShow}
        renderItem={({ item, index }) => {
          if (!item) return null;
          return (
            <TouchableOpacity
              disabled={true}
              style={{
                flex: 1,
                padding: theme.space.s,

                marginVertical: theme.space.s,
                backgroundColor: theme.colors.background,
                borderRadius: 10,
                flexDirection: 'row',
                marginHorizontal: theme.space.s,
                ...theme.defaultShadow,
              }}
              key={index}>
              <View
                style={{
                  flex: 3,
                }}>
                <FormattedMessage customFontFamily="POPPINS_BOLD">
                  {item.givenName || item.familyName
                    ? `${item.givenName} ${item.familyName}`
                    : item?.displayName}
                </FormattedMessage>
                <FormattedMessage>
                  {item.company || item.jobTitle}
                </FormattedMessage>
              </View>
              {!!item?.emailAddresses.length ? (
                <FormattedMessage>
                  {item.emailAddresses.map((item) => item.email).join('\n')}
                </FormattedMessage>
              ) : (
                <FormattedMessage>
                  {item.phoneNumbers.map((item) => item.number).join('\n')}
                </FormattedMessage>
              )}
              <TouchableOpacity
                onPress={() => onPress(item.recordID)}
                style={styles.container}>
                <View style={styles.checkbox}>
                  <AnimatedCheckbox
                    checked={contactsChecked.includes(item.recordID)}
                    highlightColor={theme.colors.attention}
                    checkmarkColor={theme.colors.background}
                    boxOutlineColor={theme.colors.attention}
                  />
                </View>
              </TouchableOpacity>
            </TouchableOpacity>
          );
        }}
      />
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  checkbox: {
    width: 50,
    height: 50,
    paddingVertical: theme.space.s,
    // backgroundColor: 'red',
  },
  text: {
    fontSize: theme.fontSizes.medium,
    flex: 1,
  },
  searchBar: {
    borderRadius: theme.space.xs,
    backgroundColor: theme.colors.backgroundDarker,
    alignItems: 'center',
    flexDirection: 'row',
    flex: 1,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    justifyContent: 'space-between',

    marginHorizontal: theme.space.s,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: theme.space.s,
  },
  sendInviteButton: {
    width: '80%',
    // backgroundColor: theme.colors.primary,
    position: 'absolute',
    alignSelf: 'center',
    bottom: theme.insets.bottom + theme.space.s,
    zIndex: 1,
  },
}));

export interface IContactsListProps {}
