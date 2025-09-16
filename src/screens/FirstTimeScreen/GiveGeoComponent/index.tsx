import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'utils/makeStyleSheet';

import { FormattedMessage } from 'components/FormattedMessage';
import messages from '../messages';
import { translate } from 'i18n';
import { ActionButton } from 'components/ActionButton';

const GiveGeoComponent: React.FC<IGiveGeoComponentProps> = ({ onChoose }) => {
  const theme = useTheme();
  const styles = makeStyles();

  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <FormattedMessage customFontFamily="POPPINS_BOLD" style={styles.title}>
          {translate(
            messages.giveUsYourGeolocation.scope,
            messages.giveUsYourGeolocation.options,
          )}
        </FormattedMessage>
      </View>
      <View style={styles.buttonContainer}>
        <ActionButton
          onPress={() => onChoose('yes')}
          title={translate(messages.yes.scope, messages.yes.options)}
          fontSize={20}
        />
        <ActionButton
          onPress={() => onChoose('no')}
          textStyle={{ color: theme.colors.text?.primary }}
          buttonStyle={{ backgroundColor: 'transparent' }}
          title={translate(messages.no.scope, messages.no.options)}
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
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
  },
  titleContainer: {
    paddingHorizontal: theme.space.m,
    flexDirection: 'row',
  },
}));
export interface IGiveGeoComponentProps {
  onChoose: (value?: any) => void;
}
export default GiveGeoComponent;
