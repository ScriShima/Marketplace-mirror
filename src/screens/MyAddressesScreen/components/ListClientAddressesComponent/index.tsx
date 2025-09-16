import React, { useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useAddressesContainerSlice } from 'containers/AddressesContainer/slice';
import { useSelector, useDispatch } from 'react-redux';
import JSONTree from 'react-native-json-tree';
import { FormattedMessage } from 'components/FormattedMessage';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { translate } from 'i18n';
import messages from 'screens/MyAddressesScreen/messages';
import { useFocusEffect } from '@react-navigation/native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import AddressElement from './AddressElement';
import { AddressesContainerState } from 'containers/AddressesContainer/slice/types';
import { ListEmptyComponent } from 'components/LIstEmptyComponent';

const ListClientAddressesComponent: React.FC<
  IListClientAddressesComponentProps
> = ({ onAddAddress }) => {
  const { actions: addressesActions, selectors: addressesSelectors } =
    useAddressesContainerSlice();
  const addresses = useSelector(addressesSelectors.addresses) as any;
  const loading = useSelector(
    addressesSelectors.loading,
  ) as AddressesContainerState['loading'];

  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  useFocusEffect(
    React.useCallback(() => {
      dispatch(addressesActions.getAddresses({}));
    }, []),
  );

  return (
    <>
      {addresses[0] ? (
        <View style={styles.container}>
          <FlatList
            showsVerticalScrollIndicator={false}
            data={addresses}
            renderItem={({ item, index }) =>
              item ? (
                <AddressElement
                  item={item}
                  index={index}
                  onAddAddress={onAddAddress}
                />
              ) : null
            }
          />
          <View>
            <TouchableOpacity
              onPress={onAddAddress}
              style={styles.submitButton}>
              <FormattedMessage
                style={{
                  fontWeight: '700',
                  fontSize: 16,
                  color: theme.colors.background,
                }}>
                {translate(
                  messages.addAddress.scope,
                  messages.addAddress.options,
                )}
              </FormattedMessage>
            </TouchableOpacity>
          </View>
        </View>
      ) : loading.getAddresses ? (
        <View
          style={{
            marginVertical: 100,

            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <ActivityIndicator size={'large'}></ActivityIndicator>
        </View>
      ) : (
        <>
          <ListEmptyComponent
            title={translate(
              messages.noAddresses.scope,
              messages.noAddresses.options,
            )}
            buttonTitle={translate(
              messages.addAddress.scope,
              messages.addAddress.options,
            )}
            description={translate(
              messages.addAnAddress.scope,
              messages.addAnAddress.options,
            )}
            onPress={onAddAddress}
          />
          {/* <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              marginVertical: 100,
            }}>
            <FontAwesome name="home" size={75} color={theme.colors.secondary} />
            <FormattedMessage style={{ fontWeight: '700', fontSize: 20 }}>
              {translate(
                messages.noAddresses.scope,
                messages.noAddresses.options,
              )}
            </FormattedMessage>
            <FormattedMessage style={{}}>
              {translate(
                messages.addAnAddress.scope,
                messages.addAnAddress.options,
              )}
            </FormattedMessage>
          </View>
          <View style={{ marginHorizontal: 20 }}>
            <TouchableOpacity
              onPress={onAddAddress}
              style={styles.submitButton}>
              <FormattedMessage
                style={{
                  fontWeight: '700',
                  fontSize: 16,
                  color: theme.colors.background,
                }}>
                {translate(
                  messages.addAddress.scope,
                  messages.addAddress.options,
                )}
              </FormattedMessage>
            </TouchableOpacity>
          </View> */}
        </>
      )}
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    padding: 20,
    backgroundColor: theme.colors.background,
    height: '100%',
  },
  submitButton: {
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    height: 50,
    marginTop: 20,
    shadowColor: theme.colors.primary,
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.36,
    shadowRadius: 6.68,

    elevation: 11,
  },
}));
export interface IListClientAddressesComponentProps {
  onAddAddress: (item?: any) => void;
}
export default ListClientAddressesComponent;
