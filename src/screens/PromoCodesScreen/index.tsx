import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, Animated } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useReferalContainerSlice } from 'containers/ReferalContainer/slice';
import { useDispatch, useSelector } from 'react-redux';
import { CouponOffer } from 'containers/ReferalContainer/slice/types';
import PromoCodesComponent from './PromoCodesComponent';
import { FormattedMessage } from 'components/FormattedMessage';
import PromocodesListComponent from './PromocodesListComponent';

const PromoCodesScreen: React.FC<IPromoCodesScreenProps> = ({}) => {
  const theme = useTheme();

  return (
    <View style={{ paddingHorizontal: theme.space.xxs, paddingBottom: 5 }}>
      <PromocodesListComponent />
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export interface IPromoCodesScreenProps {}
export default PromoCodesScreen;
