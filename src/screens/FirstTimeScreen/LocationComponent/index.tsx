import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import { useLocationsContainerSlice } from 'containers/LocationsContainer/slice';
import { useDispatch, useSelector } from 'react-redux';
import * as RNLocalize from 'react-native-localize';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from '../messages';
import { translate } from 'i18n';
import { ActionButton } from 'components/ActionButton';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { SCREENS } from 'navigators/constants';
import { useAuthHelperSlice } from 'containers/AuthHelper/slice';

const LocationComponent: React.FC<ILocationComponentProps> = ({ onChoose }) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const [chosen, setChosen] = useState(false);
  const { actions: navigationActions } = useNavigationProviderSlice();
  const { selectors: authHelperSelectors } = useAuthHelperSlice();

  const user = useSelector(authHelperSelectors.user) as {
    country: string;
  };

  const countries = require('../../../assets/countries.json');
  const localizedCountry = RNLocalize.getCountry();
  const deviceCountry =
    user?.country ||
    countries[localizedCountry === 'US' ? 'GB' : localizedCountry];
  function goToChangeCountry() {
    dispatch(
      navigationActions.navigate({
        screen: SCREENS.CHANGE_COUNTRY_SCREEN as never,
      }),
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <FormattedMessage customFontFamily="POPPINS_BOLD" style={styles.title}>
          {chosen
            ? translate(
                messages.youAreLocatedIn.scope,
                messages.youAreLocatedIn.options,
              )
            : translate(
                messages.areYouLocatedIn.scope,
                messages.areYouLocatedIn.options,
              )}{' '}
        </FormattedMessage>
        <FormattedMessage
          customFontFamily="POPPINS_BOLD"
          style={[styles.title, { color: theme.colors.primary }]}>
          {deviceCountry}
        </FormattedMessage>
        <FormattedMessage customFontFamily="POPPINS_BOLD" style={styles.title}>
          {chosen ? '!' : '?'}
        </FormattedMessage>
      </View>
      <View style={styles.buttonContainer}>
        <ActionButton
          onPress={() => {
            setChosen(true);
            onChoose();
          }}
          title={translate(messages.yesIAm.scope, messages.yesIAm.options)}
          fontSize={20}
        />
        <ActionButton
          onPress={goToChangeCountry}
          textStyle={{ color: theme.colors.text?.primary }}
          buttonStyle={{ backgroundColor: 'transparent' }}
          title={translate(
            messages.nopeChangeCountry.scope,
            messages.nopeChangeCountry.options,
          )}
          fontSize={20}
        />
      </View>
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    paddingBottom: 0,
    fontSize: theme.fontSizes.large,
    marginBottom: theme.space.l,
  },
  buttonContainer: {
    flexDirection: 'row',
  },
  titleContainer: {
    flexDirection: 'row',
  },
}));
export interface ILocationComponentProps {
  onChoose: () => void;
}
export default LocationComponent;
