import React, { useEffect, useState } from 'react';
import { View, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useSelector } from 'react-redux';
import { FormattedMessage } from 'components/FormattedMessage';
import { useCurrencyContainerSlice } from 'containers/CurrencyContainer/slice';
import { ICurrency } from 'containers/CurrencyContainer/slice/types';
import messages from '../messages';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

import { GiftCard } from 'containers/ReferalContainer/slice/types';
import FastImage from 'react-native-fast-image';

const GiftCardElement: React.FC<IGiftCardElementProps> = ({
  onChooseVoucher,
  onChangeAmount,
  item,
}) => {
  if (!item) return null;

  const [amount, setAmount] = useState(1);

  function retractAmount() {
    if (amount - 1 !== 0) setAmount(amount - 1);
  }
  function addAmount() {
    setAmount(amount + 1);
  }

  useEffect(() => {
    onChangeAmount && onChangeAmount(amount);
  }, [amount]);

  const theme = useTheme();
  const styles = makeStyles();
  const { selectors: currencySelectors } = useCurrencyContainerSlice();

  const currency = useSelector(currencySelectors.currency) as ICurrency;

  return (
    <>
      <TouchableOpacity
        disabled={!onChooseVoucher}
        onPress={() => !!onChooseVoucher && onChooseVoucher(item)}
        key={item.id}
        style={[
          {
            paddingVertical: theme.space.xxs,
            backgroundColor: theme.colors.background,
            borderRadius: theme.space.s,
            padding: theme.space.s,
          },
          theme.defaultShadow,
        ]}>
        <FastImage
          style={{
            height: 200,
            width: '100%',
          }}
          resizeMode={'cover'}
          source={{
            uri: !!item.supposedIcon
              ? `data:image/png;base64,${item.supposedIcon}`
              : `https://images.unsplash.com/photo-1628103966963-83107c7c6705?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwyNTc5NzV8MHwxfHJhbmRvbXx8fHx8fHx8fDE2MzA1OTkzMzI&ixlib=rb-1.2.1&q=80&w=1080`,
          }}
          resizeMode={FastImage.resizeMode.cover}
        />
        <View style={styles.giftCardItem}>
          <FormattedMessage
            numberOfLines={1}
            customFontFamily="POPPINS_BOLD"
            style={styles.title}>
            {item.title}
          </FormattedMessage>
        </View>
        <View style={[styles.giftCardItem]}>
          <TouchableOpacity
            onPress={() => !!onChooseVoucher && onChooseVoucher(item)}
            style={[
              { flexDirection: 'row', marginBottom: theme.space.xs },
              !!onChooseVoucher && styles.button,
            ]}>
            <FormattedMessage
              customFontFamily="POPPINS_MEDIUM"
              style={[styles.text]}
              {...messages.buyFor}></FormattedMessage>
            <FormattedMessage
              customFontFamily="POPPINS_BOLD"
              style={styles.priceText}>
              {' '}
              {currency.prefix}
              {(Number(item.price) * amount).toFixed(2)}
            </FormattedMessage>
          </TouchableOpacity>
        </View>
        {onChangeAmount && (
          <View style={styles.addArrows}>
            <FormattedMessage
              customFontFamily="POPPINS_MEDIUM"
              style={[styles.amountStyle, { marginRight: theme.space.s }]}
              {...messages.amount}></FormattedMessage>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                borderWidth: 2,
                width: 65,
                justifyContent: 'center',
                borderRadius: theme.space.xxs,
                backgroundColor: theme.colors.attention,
              }}>
              <FormattedMessage style={styles.amountNumStyle}>
                {amount}
              </FormattedMessage>
              <View>
                <TouchableOpacity
                  style={{ justifyContent: 'center' }}
                  onPress={addAmount}>
                  <MaterialIcons
                    size={25}
                    color={theme.colors.background}
                    name="keyboard-arrow-up"></MaterialIcons>
                </TouchableOpacity>
                <TouchableOpacity
                  style={{ justifyContent: 'center' }}
                  onPress={retractAmount}>
                  <MaterialIcons
                    size={25}
                    color={theme.colors.background}
                    name="keyboard-arrow-down"></MaterialIcons>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      </TouchableOpacity>
    </>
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
  button: {
    paddingHorizontal: theme.space.s,
    borderRadius: theme.space.xs,
    marginVertical: theme.space.xs,
    backgroundColor: theme.colors.backgroundDarker,
    ...theme.defaultShadow,
  },
  priceText: {
    color: theme.colors.attention,
  },
  addArrows: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  textInput: {
    marginHorizontal: theme.space.s,
    borderRadius: theme.space.xs,
    marginTop: theme.space.s,
  },
  amountStyle: {
    fontSize: theme.fontSizes.large,
    textAlign: 'center',
  },
  amountNumStyle: {
    fontSize: theme.fontSizes.large,
    textAlign: 'center',
    marginRight: 8,
    fontWeight: '700',
    color: theme.colors.background,
  },
}));
export interface IGiftCardElementProps {
  onChooseVoucher?: (item: GiftCard) => void;
  onChangeAmount?: (num: number) => void;
  item: GiftCard | null;
}
export default GiftCardElement;
