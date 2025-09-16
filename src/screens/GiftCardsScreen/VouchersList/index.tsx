import React from 'react';
import { View, TouchableOpacity, FlatList } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useDispatch, useSelector } from 'react-redux';
import { FormattedMessage } from 'components/FormattedMessage';
import { useCurrencyContainerSlice } from 'containers/CurrencyContainer/slice';
import { ICurrency } from 'containers/CurrencyContainer/slice/types';
import messages from '../messages';

import { BASE_URL } from 'utils';
import { GiftCard, Voucher } from 'containers/ReferalContainer/slice/types';
import { useReferalContainerSlice } from 'containers/ReferalContainer/slice';

const VouchersList: React.FC<IVouchersListProps> = ({ onChoose }) => {
  const theme = useTheme();
  const styles = makeStyles();
  const { selectors: currencySelectors } = useCurrencyContainerSlice();
  const {
    selectors: ReferalContainerSelectors,
    actions: ReferalContainerActions,
  } = useReferalContainerSlice();

  const vouchers = useSelector(ReferalContainerSelectors.vouchers) as Voucher[];
  const currency = useSelector(currencySelectors.currency) as ICurrency;

  return (
    <FlatList
      horizontal
      data={vouchers}
      showsHorizontalScrollIndicator={false}
      pagingEnabled
      contentContainerStyle={{ paddingHorizontal: theme.space.l }}
      snapToInterval={theme.dimensions.width * 0.9 + theme.space.m}
      renderItem={({ item }) => (
        <TouchableOpacity
          disabled={!onChoose}
          onPress={() => {
            onChoose && onChoose(item);
          }}
          style={{
            borderWidth: 1,
            padding: theme.space.s,
            width: theme.dimensions.width * 0.9,
            borderRadius: theme.space.s,
            marginRight: theme.space.m,
          }}>
          <FormattedMessage
            customFontFamily="POPPINS_BOLD"
            style={styles.title}>
            {item.barcode}
          </FormattedMessage>
          <FormattedMessage
            customFontFamily="POPPINS_BOLD"
            style={styles.priceText}>
            {currency.prefix}
            {Number(item.amount).toFixed(2)}
          </FormattedMessage>
        </TouchableOpacity>
      )}></FlatList>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    padding: theme.space.s,
    backgroundColor: theme.colors.background,
    flex: 1,
  },
  title: {
    fontSize: theme.fontSizes.large,
  },
  text: {
    fontSize: theme.fontSizes.small,
  },
  giftCardItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceText: {
    color: theme.colors.success,
  },
  addArrows: {
    flexDirection: 'row',
  },
  textInput: {
    marginHorizontal: theme.space.s,
    borderRadius: theme.space.xs,
    marginTop: theme.space.s,
  },
}));
export interface IVouchersListProps {
  onChoose?: (item: Voucher) => void;
}
export default VouchersList;
