import { View, Text } from 'react-native';
import React from 'react';
import { FormattedMessage } from 'components/FormattedMessage';
import SpecialOfferImageSlider from 'components/SpecialOfferImageSlider';
import messages from 'screens/ExploreScreen/messages';
import useTheme from 'hooks/useTheme';
import { useDispatch } from 'react-redux';
import { SCREENS } from 'navigators/constants';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';

export default function CouponImagesComponent({
  couponOffers,
}: {
  couponOffers: Record<string, any>;
}) {
  const theme = useTheme();
  const dispatch = useDispatch();
  const { actions: navigationActions } = useNavigationProviderSlice();
  return (
    <View>
      <FormattedMessage
        customFontFamily="POPPINS_BOLD"
        style={{
          fontWeight: 'bold',
          fontSize: theme.fontSizes.large,
          marginStart: theme.space.s,
        }}
        {...messages.exclusiveOffers}></FormattedMessage>
      <SpecialOfferImageSlider
        height={theme.dimensions.height * 0.2}
        width={theme.dimensions.width}
        data={couponOffers.filter(
          (item: Record<string, any>) => !item.is_expired,
        )}
        onPress={() => {
          dispatch(
            navigationActions.navigate({
              screen: SCREENS.SPECIAL_OFFERS_ENLARGE_SCREEN as never,
            }),
          );
        }}
      />
    </View>
  );
}
