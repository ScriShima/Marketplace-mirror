import React from 'react';
import { TouchableOpacity, ScrollView, Linking, Platform } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { FormattedMessage } from 'components/FormattedMessage';
import { ICONS_BASE_URL } from 'utils';
import { translate } from 'i18n';
import messages from './messages';
import FastImage from 'react-native-fast-image';

const HelpScreen: React.FC<IHelpScreenProps> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  function writeEmail() {
    Linking.openURL(`mailto:hello@OOOT.com`);
  }

  return (
    <ScrollView style={styles.container}>
      <FastImage
        resizeMode="contain"
        source={{ uri: `${ICONS_BASE_URL}/static/img/Help.png` }}
        style={{
          marginTop: theme.space.s,
          height: 210,
          width: '100%',
        }}
      />
      <FormattedMessage
        customFontFamily="POPPINS_BOLD"
        style={{
          fontSize: theme.fontSizes.h2.sm,
          textAlign: 'center',
        }}>
        What is OOOT ?
      </FormattedMessage>
      <FormattedMessage
        customFontFamily="POPPINS_MEDIUM"
        style={{
          color: theme.colors.grayColor,
        }}>
        {translate(messages.firstText.scope, messages.firstText.options)}{' '}
        <TouchableOpacity onPress={writeEmail} style={styles.emailButton}>
          <FormattedMessage
            customFontFamily="POPPINS_MEDIUM"
            style={styles.textHighlighted}>
            hello@OOOT.com
          </FormattedMessage>
        </TouchableOpacity>{' '}
        {translate(messages.secondText.scope, messages.secondText.options)}
      </FormattedMessage>
    </ScrollView>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: { paddingHorizontal: theme.space.s, marginTop: theme.space.s },
  title: {
    fontSize: theme.fontSizes.h2.md,
    textAlign: 'center',
    color: theme.colors.attention,
  },
  text: { fontSize: theme.fontSizes.medium },
  textHighlighted: {
    color: theme.colors.primary,
    fontSize: theme.fontSizes.medium,
    ...Platform.select({
      ios: {},
      android: { height: theme.fontSizes.medium + 4.5 },
    }),
  },
  emailButton: {
    padding: 0,
    transform: [{ translateY: 3 }],
    alignItems: 'center',
    justifyContent: 'center',
  },
}));
export interface IHelpScreenProps {}
export default HelpScreen;
