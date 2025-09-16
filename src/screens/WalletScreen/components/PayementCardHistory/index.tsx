import React from 'react';
import { View } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { FormattedMessage } from 'components/FormattedMessage';
import { useCurrencyContainerSlice } from 'containers/CurrencyContainer/slice';
import { useSelector } from 'react-redux';
import { CurrencyContainerState } from 'containers/CurrencyContainer/slice/types';
import { format } from 'date-fns';

const PaymentCardHistoryComponent: React.FC<
  IPaymentCardHistoryComponentProps
> = ({ item }) => {
  const theme = useTheme();
  const styles = makeStyles();
  const { selectors: currencyContainerSelectors } = useCurrencyContainerSlice();

  const currency = useSelector(
    currencyContainerSelectors.currency,
  ) as CurrencyContainerState['currency'];

  function prettyString(str: string): string {
    str = str.charAt(0).toUpperCase() + str.slice(1);
    return str.replace(/_/g, ' ');
  }

  function getItemColor(status: string) {
    switch (status) {
      case 'succeeded':
        return 'green';
      case 'requires_payment_method':
        return 'orange';
      default:
        return theme.colors.textColor;
    }
  }
  // if (item.status === 'requires_payment_method') return null;
  return (
    <>
      <View
        style={{
          flex: 1,
          marginVertical: theme.space.s,
          backgroundColor: theme.colors.background,
          borderRadius: 10,
          padding: theme.space.s,

          ...theme.defaultShadow,
        }}
        key={item.id}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            width: '100%',
          }}>
          <FormattedMessage customFontFamily="POPPINS_MEDIUM">
            {item.description}
          </FormattedMessage>

          <FormattedMessage customFontFamily="POPPINS_MEDIUM">
            {currency.prefix} {item.amount / 100}
          </FormattedMessage>
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            width: '100%',
          }}>
          <FormattedMessage
            customFontFamily="POPPINS_MEDIUM"
            style={{
              color: getItemColor(item.status),
            }}>
            {prettyString(item.status)}
          </FormattedMessage>
          <FormattedMessage
            customFontFamily="POPPINS_MEDIUM"
            style={{
              color: theme.colors.grayColor,
            }}>
            {format(item.created * 1000, 'dd-MM-yyyy')}
          </FormattedMessage>
        </View>
      </View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export interface IPaymentCardHistoryComponentProps {
  item: any;
}
export default PaymentCardHistoryComponent;
