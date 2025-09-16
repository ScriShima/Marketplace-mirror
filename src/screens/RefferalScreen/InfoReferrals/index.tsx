import React from 'react';
import { View, Share } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { FormattedMessage } from 'components/FormattedMessage';
import { fontSizes } from 'theme';
import { ActionButton } from 'components/ActionButton';
import { useDispatch, useSelector } from 'react-redux';
import { useReferalContainerSlice } from 'containers/ReferalContainer/slice';
import { ReferalLink } from 'containers/ReferalContainer/slice/types';
import Feather from 'react-native-vector-icons/Feather';
import { translate } from 'i18n';
import { ICONS_BASE_URL } from 'utils';
import messages from '../messages';
import FastImage from 'react-native-fast-image';

const InfoReferrals: React.FC<IRefferalScreenProps> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();

  const { selectors } = useReferalContainerSlice();
  const referalData = useSelector(selectors.link) as ReferalLink;

  function getMyLink() {
    Share.share({
      message:
        translate(messages.inviteText.scope, messages.inviteText.options) +
        '\n' +
        referalData.referralLink +
        '\n' +
        referalData.referralCode,
    });
  }
  return (
    <View style={{ flex: 1 }}>
      <View>
        <FastImage
          style={{
            height: 210,
            width: '100%',
            marginTop: theme.space.l,
          }}
          resizeMode={FastImage.resizeMode.contain}
          source={{
            uri: `${ICONS_BASE_URL}/static/img/ReferAFriend-01.png?width=1211&height=1001`,
          }}
        />
      </View>
      <FormattedMessage
        customFontFamily="POPPINS_BOLD"
        style={{
          paddingHorizontal: theme.space.s,
          marginTop: theme.space.s,
          fontSize: fontSizes.h2.sm,
          textAlign: 'center',
        }}
        {...messages.inviteYourFriends}
      />
      <FormattedMessage
        customFontFamily="POPPINS_MEDIUM"
        style={{
          paddingHorizontal: theme.space.s,
          color: theme.colors.grayColor,
        }}
        {...messages.inviteText}
      />

      <FormattedMessage
        customFontFamily="POPPINS_MEDIUM"
        style={{
          paddingHorizontal: theme.space.s,
          fontSize: fontSizes.small,
          textAlign: 'center',
          marginBottom: 10,
        }}
        {...messages.yourReferralCode}
      />
      <View
        style={{
          borderStyle: 'dashed',
          borderWidth: 2,
          borderColor: theme.colors.attention,
          backgroundColor: `${theme.colors.attention}20`,
          borderRadius: theme.space.s,
          marginHorizontal: theme.space.s,
          marginBottom: 20,
        }}>
        <FormattedMessage
          customFontFamily="POPPINS_BOLD"
          style={{
            padding: theme.space.s,
            fontSize: fontSizes.small,
            textAlign: 'center',
            color: theme.colors.attention,
          }}>
          {referalData.referralCode}
        </FormattedMessage>
      </View>
      <View
        style={{
          alignItems: 'center',
          marginBottom: theme.space.m,
        }}>
        <ActionButton
          onPress={getMyLink}
          buttonStyle={{
            backgroundColor: theme.colors.attention,
            marginTop: 10,
            borderRadius: theme.space.xxxl,
            width: 50,
            height: 50,
            minWidth: 0,
            marginHorizontal: theme.space.s,
            alignItems: 'center',
          }}>
          <Feather size={30} color={theme.colors.background} name="share" />
        </ActionButton>
        <FormattedMessage
          customFontFamily="POPPINS_MEDIUM"
          style={{
            fontSize: fontSizes.small,
            textAlign: 'center',
            color: theme.colors.grayColor,
          }}
          {...messages.share}></FormattedMessage>
      </View>
    </View>
  );
};
const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export interface IRefferalScreenProps {}
export default InfoReferrals;
