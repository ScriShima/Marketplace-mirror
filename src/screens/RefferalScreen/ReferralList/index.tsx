import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import { useSelector } from 'react-redux';
import { useReferalContainerSlice } from 'containers/ReferalContainer/slice';
import { Refferal } from 'containers/ReferalContainer/slice/types';
import { FormattedMessage } from 'components/FormattedMessage';
import useTheme from 'hooks/useTheme';
import messages from '../messages';
import { translate } from 'i18n';
import { useCurrencyContainerSlice } from 'containers/CurrencyContainer/slice';
import { ICurrency } from 'containers/CurrencyContainer/slice/types';

export const ReferralList: React.FC<IReferralListProps> = ({}) => {
  const { actions, selectors } = useReferalContainerSlice();
  const theme = useTheme();

  const { selectors: currencySelectors } = useCurrencyContainerSlice();
  const currency = useSelector(currencySelectors.currency) as ICurrency;

  const refferals = useSelector(selectors.refferals) as Refferal[];

  return (
    <FlatList
      ListHeaderComponent={
        <>
          <FormattedMessage
            customFontFamily="POPPINS_BOLD"
            style={{
              textAlign: 'left',
              fontSize: theme.fontSizes.large,
              paddingHorizontal: theme.space.s,
            }}>
            {translate(messages.bonusGain.scope, messages.bonusGain.options)}:{' '}
            {currency.prefix}
            {refferals.filter((item) => Number(item.is_valid)).length * 10}
            {currency.suffix}
          </FormattedMessage>
          <FormattedMessage
            style={{
              textAlign: 'left',
              fontSize: theme.fontSizes.small,
              paddingHorizontal: theme.space.s,
            }}>
            {translate(messages.refAmount.scope, messages.refAmount.options)}:{' '}
            {refferals.filter((item) => Number(item.is_valid)).length}
          </FormattedMessage>
        </>
      }
      data={refferals}
      renderItem={({ item }) => {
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
            key={item.id}>
            <View
              style={{
                flex: 3,
              }}>
              <FormattedMessage customFontFamily="POPPINS_BOLD">
                {item.client_name}
              </FormattedMessage>
            </View>
            <FormattedMessage>{item.client_email}</FormattedMessage>
            <FormattedMessage
              style={{
                marginLeft: theme.space.s,
                color: !!Number(item.is_valid)
                  ? theme.colors.success
                  : theme.colors.attention,
              }}>
              {!!Number(item.is_valid)
                ? translate(messages.valid.scope, messages.valid.options)
                : translate(messages.invalid.scope, messages.invalid.options)}
            </FormattedMessage>
          </TouchableOpacity>
        );
      }}
    />
  );
};

export interface IReferralListProps {}
