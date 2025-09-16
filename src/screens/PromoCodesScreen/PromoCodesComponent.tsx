import React, { useEffect } from 'react';
import { View, Share } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { FormattedMessage } from 'components/FormattedMessage';
import { format, parseISO } from 'date-fns';
import { useDispatch, useSelector } from 'react-redux';
import { TouchableOpacity } from 'react-native-gesture-handler';
import Clipboard from '@react-native-clipboard/clipboard';
import messages from './messages';
import { useReferalContainerSlice } from 'containers/ReferalContainer/slice';
import { translate } from 'i18n';
import { ReferalLink } from 'containers/ReferalContainer/slice/types';
import LinearGradient from 'react-native-linear-gradient';

const PromoCodesComponent: React.FC<IPromoCodesComponentProps> = ({
  item,
  onCopy,
  index,
}) => {
  const theme = useTheme();
  const styles = makeStyles();

  const { actions, selectors } = useReferalContainerSlice();
  const dispatch = useDispatch();

  const referalData = useSelector(selectors.link) as ReferalLink;

  const copyToClipboard = () => {
    onCopy(item.code);
    Clipboard.setString(item.code);
  };

  function getMyReferalData() {
    dispatch(actions.getMyReferalLink({}));
  }

  useEffect(() => {
    getMyReferalData();
  }, []);

  function sharePromocodeLink() {
    Share.share({
      message:
        translate(messages.promoText.scope, messages.promoText.options) +
        '\n' +
        item.code +
        '\n' +
        referalData.referralLink,
    });
  }

  const formattedStartDate = format(
    parseISO(item.available_from),
    'dd.MM.yyyy',
  );
  const formattedEndDate = format(parseISO(item.available_to), 'dd.MM.yyyy');
  const formattedDateRange = `${formattedStartDate} - ${formattedEndDate}`;

  const isEvenIndex = index % 2 === 0;
  const gradientColors = isEvenIndex
    ? ['#069c63', '#02a59b']
    : ['#101a28', '#1f3048'];

  const formatMessages = [
    {
      id: 0,
      message: `Voucher Value ${item.value}${
        item.type === 'percentage' ? '%' : '£'
      }`,
      paddingTop: 10,
    },
    {
      id: 1,
      message: `CODE: ${item.code}`,
    },
    {
      id: 2,
      message: `${item.description}`,
      fontSize: 14,
      paddingHorizontal: 15,
    },
    {
      id: 3,
      message: `Availability: ${formattedDateRange}`,
      paddingBottom: 10,
    },
  ];

  return (
    <>
      <TouchableOpacity onPress={copyToClipboard} key={item.id}>
        <LinearGradient
          colors={gradientColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradient}>
          <View style={[styles.absolute, styles.absoluteLeft]} />
          <View style={[styles.absolute, styles.abosoluteRight]} />
          {formatMessages.map((item) => (
            <FormattedMessage
              style={[
                styles.messages,
                {
                  fontSize: item.fontSize ? item.fontSize : 16,
                  paddingTop: item.paddingTop,
                  paddingBottom: item.paddingBottom,
                  paddingHorizontal: item.paddingHorizontal,
                },
              ]}
              key={item.id}>
              {item.message}
            </FormattedMessage>
          ))}
        </LinearGradient>
      </TouchableOpacity>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
  gradient: {
    alignItems: 'center',
    width: '100%',
    borderRadius: 10,
    marginVertical: 10,
  },
  absolute: {
    position: 'absolute',
    backgroundColor: theme.colors.background,
    top: '50%',
    height: 20,
    width: 20,
    borderRadius: 20,
    transform: [{ translateY: -5 }],
  },
  absoluteLeft: {
    left: -10,
  },
  abosoluteRight: {
    right: -10,
  },
  messages: {
    padding: 4,
    fontWeight: '800',
    color: 'white',
    textAlign: 'center',
  },
}));
export interface IPromoCodesComponentProps {
  item: any;
  index: number;
  onCopy: (string: string) => void;
}
export default PromoCodesComponent;
