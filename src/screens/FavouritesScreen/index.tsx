import React, { useEffect, useState } from 'react';
import {
  Text,
  View,
  SafeAreaView,
  TextInput,
  Button,
  Alert,
  StyleSheet,
} from 'react-native';
import EmptyFavouritesComponent from './components/EmptyFavouritesComponent';
import FavouritesListComponent from './components/FavouritesListComponent';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFavouritesContainerSlice } from 'containers/FavouritesContainer/slice';
import { useDispatch, useSelector } from 'react-redux';
import { translate } from 'i18n';
import messages from './messages';
import { FormattedMessage } from 'components/FormattedMessage';
import useTheme from 'hooks/useTheme';

const FavouritesScreen: React.FC<IFavouritesScreenProps> = (props) => {
  const { actions: favoritesActions, selectors: favoritesSelectors } =
    useFavouritesContainerSlice();

  const favourites = useSelector(favoritesSelectors.favourites) as any;
  const dispatch = useDispatch();
  const theme = useTheme();
  useEffect(() => {
    dispatch(favoritesActions.setLocationFavorites({}));
  }, []);
  return (
    <>
      <SafeAreaView
        style={{ backgroundColor: theme.colors.background, flex: 1 }}>
        <FavouritesListComponent
          heading={translate(
            messages.MyFavourites.scope,
            messages.MyFavourites.options,
          )}
        />
      </SafeAreaView>
    </>
  );
};
export interface IFavouritesScreenProps {}
export default FavouritesScreen;
