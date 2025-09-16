import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import FavouritesListComponent from 'screens/FavouritesScreen/components/FavouritesListComponent';
import { translate } from 'i18n';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from './messages';
import { useFavouritesContainerSlice } from 'containers/FavouritesContainer/slice';
import { useDispatch, useSelector } from 'react-redux';
const WishListScreen: React.FC<IWishListScreenProps> = ({}) => {
  const { actions: favoritesActions, selectors: favoritesSelectors } =
    useFavouritesContainerSlice();
  const favourites = useSelector(favoritesSelectors.favourites) as any;
  const dispatch = useDispatch();
  const theme = useTheme();
  const styles = makeStyles();
  useEffect(() => {
    dispatch(favoritesActions.setLocationFavorites({}));
  }, []);
  return (
    <>
      <View>
        {favourites?.length >= 1 ? (
          <FavouritesListComponent
            heading={
              <FormattedMessage>
                {translate(
                  messages.yourWishList.scope,
                  messages.yourWishList.options,
                )}
              </FormattedMessage>
            }
          />
        ) : (
          <View
            style={{
              alignContent: 'center',
              justifyContent: 'center',
              height: '100%',
              width: '100%',
            }}>
            <FormattedMessage
              style={{ textAlign: 'center', fontWeight: '700', fontSize: 18 }}>
              {translate(messages.emptyList.scope, messages.emptyList.options)}
            </FormattedMessage>
          </View>
        )}
      </View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export interface IWishListScreenProps {}
export default WishListScreen;
