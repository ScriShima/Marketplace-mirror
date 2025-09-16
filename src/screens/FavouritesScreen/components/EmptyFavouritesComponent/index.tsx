import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import messages from '../../messages';
import { translate } from 'i18n';
import { FormattedMessage } from 'components/FormattedMessage';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { useDispatch } from 'react-redux';
import { SCREENS } from 'navigators/constants';
import { ListEmptyComponent } from 'components/LIstEmptyComponent';
const EmptyFavouritesComponent: React.FC<
  IEmptyFavouritesComponentProps
> = ({}) => {
  const { actions: navigationActions, selectors } =
    useNavigationProviderSlice();
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();

  return (
    <>
      <ListEmptyComponent
        title={translate(
          messages.favouriteDescription.scope,
          messages.favouriteDescription.options,
        )}
        customDescription={
          <>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                paddingHorizontal: theme.space.s,
              }}>
              <FormattedMessage style={styles.centerText}>
                {translate(
                  messages.addAsalon.scope,
                  messages.addAsalon.options,
                )}
              </FormattedMessage>
              <FontAwesome
                name="heart-o"
                size={16}
                style={{ paddingHorizontal: 4, paddingVertical: 2 }}
                color={theme.colors.primary}
              />
            </View>

            <FormattedMessage style={styles.centerText}>
              {translate(
                messages.ByHearting.scope,
                messages.ByHearting.options,
              )}
            </FormattedMessage>
          </>
        }
      />
      {/* <View style={styles.container}>
        <View style={styles.headerHandler}>
          <FormattedMessage style={styles.headerStyle}>{translate(messages.yourPersonalFavourites.scope, messages.yourPersonalFavourites.options)}</FormattedMessage>
        </View>
        <View style={{ marginVertical: 100 }}>
          <View>
            <FormattedMessage style={styles.centerText}>
              {translate(messages.favouriteDescription.scope, messages.favouriteDescription.options)}
            </FormattedMessage>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
            <FormattedMessage style={styles.centerText}>
              {translate(messages.addAsalon.scope, messages.addAsalon.options)}
            </FormattedMessage>
            <FontAwesome name='heart-o' size={16} style={{ paddingHorizontal: 4, paddingVertical: 2 }} color={theme.colors.primary} />
            <FormattedMessage style={styles.centerText}>
              {translate(messages.ByHearting.scope, messages.ByHearting.options)}
            </FormattedMessage>
          </View>
        </View>
        <View style={{}}>
          <TouchableOpacity style={styles.findSalonsButton}
            onPress={() => {
              dispatch(navigationActions.navigate({
                screen: SCREENS.EXPLORE as never,
              }))
            }}
          >
            <FormattedMessage style={styles.findSalonsButtonText}>{translate(messages.findSalons.scope, messages.findSalons.options)}</FormattedMessage>
          </TouchableOpacity>
        </View>
      </View> */}
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    backgroundColor: theme.colors.background,
    width: '100%',
    height: '100%',
    paddingHorizontal: 20,
  },
  headerHandler: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 100,
    marginVertical: 100,
  },
  headerStyle: {
    fontSize: 16,
    fontWeight: '600',
  },
  findSalonsButton: {
    backgroundColor: theme.colors.background,
    borderColor: theme.colors.primary,
    borderWidth: 4,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    height: 50,
    marginTop: 20,
    shadowColor: theme.colors.primary,
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.36,
    shadowRadius: 6.68,
    elevation: 11,
  },
  findSalonsButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.primary,
  },
  centerText: {
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '600',
  },
}));
export interface IEmptyFavouritesComponentProps {}
export default EmptyFavouritesComponent;
