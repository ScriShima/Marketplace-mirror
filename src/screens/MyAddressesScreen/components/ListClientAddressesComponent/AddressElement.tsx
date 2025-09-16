import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { useAddressesContainerSlice } from 'containers/AddressesContainer/slice';
import {
  AddressesContainerState,
  IAddress,
} from 'containers/AddressesContainer/slice/types';

import useTheme from 'hooks/useTheme';
import { useDispatch, useSelector } from 'react-redux';
import { FormattedMessage } from 'components/FormattedMessage';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { translate } from 'i18n';
import messages from 'screens/MyAddressesScreen/messages';
import AntDesign from 'react-native-vector-icons/AntDesign';

const AddressElement = ({
  onAddAddress,
  index,
  item,
}: {
  onAddAddress: (item: IAddress) => void;
  index: string;
  item: IAddress;
}) => {
  const { actions: addressesActions, selectors: addressesSelectors } =
    useAddressesContainerSlice();
  const theme = useTheme();
  const dispatch = useDispatch();
  const loadingAddress = useSelector(
    addressesSelectors.loading,
  ) as AddressesContainerState['loading'];

  const [loading, setLoading] = useState(false);

  function deleteAddress(id: string) {
    dispatch(addressesActions.deleteAddress({ id }));
    setLoading(true);
  }

  useEffect(() => {
    if (!loadingAddress.deleteAddress) {
      setLoading(false);
    }
  }, [loadingAddress.deleteAddress]);

  return (
    <TouchableOpacity
      disabled={loading}
      onPress={() => onAddAddress(item)}
      key={index}
      style={{
        height: 100,
        shadowColor: '#000',
        width: '100%',
        shadowOffset: {
          width: 0,
          height: 1,
        },
        shadowOpacity: 0.2,
        shadowRadius: 1.41,
        elevation: 2,
        backgroundColor: theme.colors.backgroundDarker,
        marginVertical: 10,
        borderRadius: 6,
        padding: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
      <View>
        <View style={{ flexDirection: 'row' }}>
          <FormattedMessage
            style={{
              fontWeight: '700',
              fontSize: 16,
              textAlign: 'left',
              width: '90%',
            }}>
            {item.address}
          </FormattedMessage>
        </View>
        <View>
          <FormattedMessage
            style={{
              fontWeight: '700',
              fontSize: 16,
            }}>
            {item.country_code}
          </FormattedMessage>
          <FormattedMessage>
            {item.city} {item.postcode}
          </FormattedMessage>
        </View>
        <View
          style={{
            flexDirection: 'row',
            padding: 2,
            justifyContent: 'space-between',
          }}>
          {Number(item.is_billing_address) === 1 && (
            <>
              <FormattedMessage style={{ fontWeight: '500', fontSize: 12 }}>
                {translate(
                  messages.billingAddress.scope,
                  messages.billingAddress.options,
                )}
              </FormattedMessage>
              <FontAwesome
                name="money"
                size={14}
                color={theme.colors.secondary}
                style={{ paddingHorizontal: 4 }}
              />
            </>
          )}
          {/* {Number(item.is_shipping_address) === 1 && (
            <>
              <FormattedMessage style={{ fontWeight: '500', fontSize: 12 }}>
                {translate(
                  messages.shippingAddress.scope,
                  messages.shippingAddress.options,
                )}
              </FormattedMessage>
              <FontAwesome
                name="send"
                size={14}
                color={theme.colors.secondary}
                style={{ paddingHorizontal: 4 }}
              />
            </>
          )} */}
        </View>
      </View>
      <View>
        {loading ? (
          <ActivityIndicator
            style={{ width: 30, height: 30 }}
            size={'large'}></ActivityIndicator>
        ) : (
          <TouchableOpacity
            onPress={() => deleteAddress(item.id)}
            style={{ width: 30, height: 30 }}>
            <AntDesign name={'delete'} color={theme.colors.primary} size={30} />
          </TouchableOpacity>
        )}
        <TouchableOpacity
          onPress={() => onAddAddress(item)}
          style={{ width: 30, height: 30, marginTop: theme.space.xs }}>
          <AntDesign name={'edit'} size={30} color={theme.colors.textColor} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

export default AddressElement;

const styles = StyleSheet.create({});
