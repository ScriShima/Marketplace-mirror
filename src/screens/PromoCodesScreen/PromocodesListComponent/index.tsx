import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, Animated } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useReferalContainerSlice } from 'containers/ReferalContainer/slice';
import { useDispatch, useSelector } from 'react-redux';
import { CouponOffer } from 'containers/ReferalContainer/slice/types';
import { FormattedMessage } from 'components/FormattedMessage';
import PromoCodesComponent from '../PromoCodesComponent';
import { ListEmptyComponent } from 'components/LIstEmptyComponent';
import { translate } from 'i18n';
import messages from '../messages';

const PromocodesListComponent: React.FC<
  IPromocodesListComponentProps
> = ({}) => {
  const dispatch = useDispatch();

  const {
    selectors: ReferalContainerSelectors,
    actions: ReferalContainerActions,
  } = useReferalContainerSlice();
  const couponOffers = useSelector(
    ReferalContainerSelectors.couponOffers,
  ) as CouponOffer[];
  const theme = useTheme();
  const styles = makeStyles();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [copiedValue, setCopiedValue] = useState('');

  useEffect(() => {
    dispatch(ReferalContainerActions.getCouponOffers({}));
  }, []);

  function onCopy(str: string) {
    setCopiedValue(str);
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 3000,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }
  return (
    <>
      <FlatList
        ListEmptyComponent={
          <ListEmptyComponent
            title={translate(
              messages.noPromocodes.scope,
              messages.noPromocodes.options,
            )}
            description={translate(
              messages.noPromocodesAvailable.scope,
              messages.noPromocodesAvailable.options,
            )}
          />
        }
        data={couponOffers.filter(
          (item) => !item.is_expired && item.type === 'percentage',
        )}
        contentContainerStyle={{
          paddingHorizontal: theme.space.xs,
          paddingBottom: 54 + theme.insets.bottom + theme.space.s,
        }}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item, index) => item.code || '' + index}
        renderItem={({ item, index }) => (
          <PromoCodesComponent onCopy={onCopy} item={item} index={index} />
        )}></FlatList>
      <Animated.View
        style={[
          { opacity: fadeAnim },
          {
            justifyContent: 'center',
            width: '100%',
            position: 'absolute',
            bottom: 30,
            flexDirection: 'row',
          },
        ]}>
        <View
          style={{
            backgroundColor: theme.colors.background,
            borderRadius: theme.space.s,
            padding: 10,
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <FormattedMessage
            style={{ fontSize: theme.fontSizes.large }}
            customFontFamily="POPPINS_MEDIUM">
            Copied
          </FormattedMessage>
          <FormattedMessage
            customFontFamily="POPPINS_BOLD"
            style={{
              fontSize: theme.fontSizes.large,
              marginLeft: theme.space.xxs,
            }}>
            {copiedValue}
          </FormattedMessage>
        </View>
      </Animated.View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export interface IPromocodesListComponentProps {}
export default PromocodesListComponent;
