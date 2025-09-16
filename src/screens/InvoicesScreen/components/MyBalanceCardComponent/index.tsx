import React from 'react';
import { View, Image, Text, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { FormattedMessage } from 'components/FormattedMessage';
import { format, parseISO } from 'date-fns';
import { useCurrencyContainerSlice } from 'containers/CurrencyContainer/slice';
import { useDispatch, useSelector } from 'react-redux';
import { CurrencyContainerState } from 'containers/CurrencyContainer/slice/types';
import messages from 'screens/InvoicesScreen/messages';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { SCREENS } from 'navigators/constants';
import { translate } from 'i18n';

const MyBalanceCardComponent: React.FC<IMyBalanceCardComponentProps> = ({
  item,
  onDownloadPress,
}) => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const styles = makeStyles();
  const { selectors: currencyContainerSelectors } = useCurrencyContainerSlice();
  const { actions: navigationActions } = useNavigationProviderSlice();

  const currency = useSelector(
    currencyContainerSelectors.currency,
  ) as CurrencyContainerState['currency'];

  function openInvoice() {
    dispatch(
      navigationActions.navigate({
        screen: SCREENS.INVOICES_DETAILS as never,
        params: { ...item },
      }),
    );
  }
  return (
    <>
      <TouchableOpacity
        onPress={openInvoice}
        style={{
          flex: 1,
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
            padding: 10,
          }}>
          <FormattedMessage style={{ color: theme.colors.grayColor }}>
            {format(parseISO(item.make_date), 'dd.MM.yyyy HH:mm:ss')}
          </FormattedMessage>
          <FormattedMessage numberOfLines={1} customFontFamily="POPPINS_MEDIUM">
            {item.booking_data &&
              `${item.items.length} ${translate(
                messages.servicesAt.scope,
                messages.servicesAt.options,
              )} `}
            {item.booking_data?.salon_name || item.items[0]?.item}
          </FormattedMessage>
        </View>
        <View
          style={{
            padding: theme.space.s,
          }}>
          <FormattedMessage
            style={{
              fontWeight: '100',
              fontSize: theme.fontSizes.small,
              color: theme.colors.attention,
              textAlign: 'right',
            }}>
            {currency.prefix} {item.value}
          </FormattedMessage>
          <TouchableOpacity
            onPress={() => onDownloadPress(item.id)}
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
            <MaterialIcons
              color={theme.colors.textColor}
              name={'file-download'}
              size={18}
            />
            <FormattedMessage {...messages.downloadPdf}></FormattedMessage>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export interface IMyBalanceCardComponentProps {
  item: any;
  onDownloadPress: (id: string) => void;
}
export default MyBalanceCardComponent;
