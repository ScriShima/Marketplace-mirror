import React, { useEffect, useState } from 'react';
import { View, TouchableOpacity, ScrollView, Text } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useDispatch, useSelector } from 'react-redux';

import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';

import { translate } from 'i18n';
import { FormattedMessage } from 'components/FormattedMessage';
import { ICurrency } from 'containers/CurrencyContainer/slice/types';
import { useCurrencyContainerSlice } from 'containers/CurrencyContainer/slice';
import messages from './messages';
import { format, parseISO } from 'date-fns';
import { SCREENS } from 'navigators/constants';
import FastImage from 'react-native-fast-image';
import { useHistoryContainerSlice } from 'containers/HistoryContainer/slice';
import { HistoryContainerState } from 'containers/HistoryContainer/slice/types';
import Pdf from 'react-native-pdf';
import { ActivityIndicator } from 'react-native';

const InvoicesDetailsScreen: React.FC<ILocationDetailsProps> = ({ route }) => {
  const {
    make_date,
    salon_name,
    value,
    booking_data,
    items,
    location_data,
    paid,
    id: invoice_id,
  } = route.params || {};

  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const { selectors: currencySelectors } = useCurrencyContainerSlice();
  const currency = useSelector(currencySelectors.currency) as ICurrency;
  const { actions: navigationActions } = useNavigationProviderSlice();
  const {
    actions: historyContainerActions,
    selectors: historyContainerSelectors,
  } = useHistoryContainerSlice();
  const invoicePdf = useSelector(
    historyContainerSelectors.invoicePdf,
  ) as HistoryContainerState['invoicePdf'];
  const loading = useSelector(
    historyContainerSelectors.loading,
  ) as HistoryContainerState['loading'];
  const [dataPdfFile, setDataPdfFile] = useState<string | null>(null);

  function goToLocation() {
    dispatch(
      navigationActions.navigate({
        screen: SCREENS.LOCATION_DETAILS as never,
        params: {
          location_id: location_data.id,
        },
      }),
    );
  }

  useEffect(() => {
    if (invoicePdf?.pdf)
      setDataPdfFile('data:application/pdf;base64,' + invoicePdf?.pdf);
  }, [invoicePdf]);

  useEffect(() => {
    dispatch(historyContainerActions.getInvoicePdf({ invoice_id: invoice_id }));
  }, []);

  return (
    <ScrollView style={styles.container}>
      {location_data && (
        <TouchableOpacity
          onPress={goToLocation}
          style={styles.locationDataItem}>
          <FastImage
            style={styles.avatar}
            source={{ uri: location_data.avatar }}
          />
          <View style={{ flex: 1, paddingRight: theme.space.s }}>
            <FormattedMessage
              style={{ fontSize: theme.fontSizes.medium }}
              customFontFamily="POPPINS_BOLD">
              {location_data.title || salon_name}
            </FormattedMessage>

            <View style={{ flexDirection: 'row', flex: 1 }}>
              <FormattedMessage
                customFontFamily="POPPINS_MEDIUM"
                style={{
                  color: theme.colors.grayColor,
                }}>
                {location_data?.address}
              </FormattedMessage>
              {/* <Feather name="map-pin" color={theme.colors.primary} size={20} /> */}
            </View>
          </View>
        </TouchableOpacity>
      )}
      {booking_data && (
        <View style={{ paddingRight: theme.space.s }}>
          <FormattedMessage
            style={{ fontSize: theme.fontSizes.medium }}
            customFontFamily="POPPINS_BOLD">
            {booking_data.staff_name}
          </FormattedMessage>
          <View style={{ paddingVertical: theme.space.s }}>
            {/* {!!booking_data.staff_email && (
              <TouchableOpacity
                style={{ flexDirection: 'row' }}
                onPress={() => {
                  Linking.openURL(`mailto:${booking_data.staff_email}`);
                }}>
                <FormattedMessage
                  customFontFamily="POPPINS_MEDIUM"
                  style={{
                    fontSize: theme.fontSizes.medium,
                  }}>
                  {booking_data.staff_email}
                </FormattedMessage>
                <Feather
                  style={{ marginLeft: theme.space.xs }}
                  name="mail"
                  color={theme.colors.primary}
                  size={20}
                />
              </TouchableOpacity>
            )} */}
            {/* {!!booking_data.staff_phone && (
              <TouchableOpacity
                style={{ flexDirection: 'row' }}
                onPress={() =>
                  Linking.openURL(`tel:${booking_data.staff_phone}`)
                }>
                <FormattedMessage
                  style={{
                    fontSize: theme.fontSizes.medium,
                  }}
                  customFontFamily="POPPINS_MEDIUM">
                  {booking_data.staff_phone}
                </FormattedMessage>
                <Feather
                  style={{ marginLeft: theme.space.xs }}
                  name="phone"
                  color={theme.colors.primary}
                  size={20}
                />
              </TouchableOpacity>
            )} */}
            {!!booking_data.duration && (
              <View style={{ flexDirection: 'row' }}>
                <FormattedMessage
                  style={{
                    fontSize: theme.fontSizes.medium,
                  }}
                  customFontFamily="POPPINS_MEDIUM">
                  {translate(
                    messages.duration.scope,
                    messages.duration.options,
                  )}
                  :{' '}
                </FormattedMessage>
                <FormattedMessage
                  style={{
                    fontSize: theme.fontSizes.medium,
                  }}
                  customFontFamily="POPPINS_MEDIUM">
                  {booking_data.duration} min
                </FormattedMessage>
              </View>
            )}
          </View>
        </View>
      )}
      <View style={styles.rowContainer}>
        <FormattedMessage
          style={{ fontSize: theme.fontSizes.small }}
          customFontFamily="POPPINS_MEDIUM"
          {...messages.createdAt}></FormattedMessage>
        <FormattedMessage
          style={{ fontSize: theme.fontSizes.medium }}
          customFontFamily="POPPINS_MEDIUM">
          {format(parseISO(make_date), 'dd-MM-yyyy HH:mm:ss')}
        </FormattedMessage>
      </View>
      <View style={{ marginTop: 10 }}>
        {items.map((item) => {
          return (
            <View
              style={{
                backgroundColor: theme.colors.background,
                paddingVertical: theme.space.s,
                marginTop: theme.space.xs,
                borderRadius: theme.space.xs,

                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              <FormattedMessage
                numberOfLines={1}
                style={{
                  flex: 5,
                  fontSize: theme.fontSizes.medium,
                  color:
                    item.type === 'coupon'
                      ? theme.colors.primary
                      : theme.colors.textColor,

                  paddingHorizontal: theme.space.s,
                }}
                customFontFamily="POPPINS_MEDIUM">
                {item.item}
              </FormattedMessage>
              <FormattedMessage
                style={{
                  flex: 1,
                  fontSize: theme.fontSizes.medium,
                  paddingHorizontal: theme.space.s,
                  textAlign: 'center',
                  color:
                    item.type === 'coupon'
                      ? theme.colors.primary
                      : theme.colors.textColor,
                }}
                customFontFamily="POPPINS_MEDIUM">
                {Number(item.price) < 0 ? '- ' : ''}
                {currency.prefix}
                {Math.abs(Number(item.price)).toFixed(0)}
              </FormattedMessage>
            </View>
          );
        })}
        <View
          style={{
            flexDirection: 'row',
            paddingVertical: theme.space.s,
            justifyContent: 'space-between',
          }}>
          <FormattedMessage
            style={{
              flex: 1,
              fontSize: theme.fontSizes.medium,
            }}
            customFontFamily="POPPINS_BOLD">
            {translate(messages.total.scope, messages.total.options)}:{' '}
            {currency.prefix}
            {items.reduce((acc, el) => (acc += Number(el.price)), 0)}
          </FormattedMessage>
          <FormattedMessage
            style={{
              fontSize: theme.fontSizes.medium,
            }}
            customFontFamily="POPPINS_MEDIUM">
            {translate(messages.paidBy.scope, messages.paidBy.options)}{' '}
            <FormattedMessage
              style={{
                color: theme.colors.primary,
                fontSize: theme.fontSizes.medium,
              }}
              customFontFamily="POPPINS_BOLD">
              {paid}
            </FormattedMessage>
          </FormattedMessage>
        </View>
      </View>
      {loading.getInvoicePdf ? (
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: theme.space.s,
          }}>
          <ActivityIndicator size={'large'}></ActivityIndicator>
          <FormattedMessage>Loading PDF...</FormattedMessage>
        </View>
      ) : (
        !!dataPdfFile && (
          <Pdf
            trustAllCerts={false}
            source={{ uri: dataPdfFile }}
            onLoadComplete={(numberOfPages, filePath) => {
              console.log(`Number of pages: ${numberOfPages}`);
            }}
            onPageChanged={(page, numberOfPages) => {
              console.log(`Current page: ${page}`);
            }}
            onError={(error) => {
              console.log(error);
            }}
            onPressLink={(uri) => {
              console.log(`Link pressed: ${uri}`);
            }}
            style={{
              height: theme.dimensions.height,
              width: theme.dimensions.width,
            }}
          />
        )
      )}
    </ScrollView>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    flex: 1,
    paddingHorizontal: theme.space.s,
    marginTop: theme.space.m,
  },
  rowContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: theme.space.s,
    resizeMode: 'cover',
    marginRight: theme.space.s,
  },
  locationDataItem: {
    flexDirection: 'row',
    marginBottom: theme.space.s,
  },
}));
export interface ILocationDetailsProps {
  route: { params: any };
}
export default InvoicesDetailsScreen;
