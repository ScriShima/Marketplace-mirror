import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Pressable,
  StyleSheet,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { FormattedMessage } from 'components/FormattedMessage';
import { translate } from 'i18n';
import useTheme from 'hooks/useTheme';
import messages from '../../messages';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFavouritesContainerSlice } from 'containers/FavouritesContainer/slice';
import { useFocusEffect } from '@react-navigation/native';
import { Rating, AirbnbRating } from 'react-native-ratings';

import { useDispatch, useSelector } from 'react-redux';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { SCREENS } from 'navigators/constants';
import MapView, { PROVIDER_GOOGLE } from 'react-native-maps';
import StarBlock from 'components/RatingBlock';
type Props = {
  location: any;
};

export default function InfoCard({ location }: Props) {
  const theme = useTheme();
  const { actions: favouritesActions, selectors: favouritesSelectors } =
    useFavouritesContainerSlice();
  const { actions: navigationProviderActions } = useNavigationProviderSlice();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(favouritesActions.setLocationFavorites({}));
  }, []);

  const parsedRating =
    parseInt(location.rating || '0') > 5
      ? parseInt(location.rating || '0') / 2
      : parseInt(location.rating || '0');

  return (
    <View style={{ paddingHorizontal: 10 }}>
      <View
        style={{
          padding: 2,
          flexDirection: 'row',
          marginVertical: 2,
          width: '100%',
        }}>
        {location.type != '' && (
          <View
            style={{
              backgroundColor: theme.colors.primary,
              padding: 4,
              borderRadius: 20,
              width: 50,
              alignItems: 'center',
              justifyContent: 'center',
              marginVertical: 6,
            }}>
            <FormattedMessage
              style={{
                color: theme.colors.background,
                fontWeight: '600',
                fontSize: 14,
              }}>
              {location.type}
            </FormattedMessage>
          </View>
        )}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            width: 200,
            marginHorizontal: 6,
          }}>
          <StarBlock imageSize={20} rating={parsedRating} noNumber={true} />

          <FormattedMessage
            style={{
              color: theme.colors.grayColor,
              fontSize: 14,
              flex: 1,
              flexWrap: 'wrap',
              marginLeft: 4,
            }}>
            {location.review_count || 0}{' '}
            {translate(messages.reviews.scope, messages.reviews.options)}
          </FormattedMessage>
        </View>
      </View>
      <View style={{ flexDirection: 'row', padding: 4 }}>
        <View style={{ marginRight: 4 }}>
          <AntDesign name="phone" size={16} color={theme.colors.textColor} />
        </View>
        <Text style={{ color: theme.colors.textColor }}>
          {location.address}
        </Text>
      </View>
      <Text
        style={{
          color: theme.colors.grayColor,
          fontSize: 12,
          fontWeight: '500',
          paddingVertical: 6,
          marginVertical: 10,
        }}>
        {location.description}
      </Text>
    </View>
  );
}
