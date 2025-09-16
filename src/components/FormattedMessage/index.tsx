import React, { Children } from 'react';
import { Text, TextProps } from 'react-native';

import * as i18n from 'i18n';
import { createSelector } from 'reselect';
import { makeSelectLocale } from 'providers/LanguageProvider/selectors';
import { useSelector } from 'react-redux';

import { makeStyleSheet } from 'theme/makeStyleSheet';
import JSONTree from 'react-native-json-tree';
import fonts, { FONT_TYPES } from 'assets/fonts';

const stateSelector = createSelector(makeSelectLocale(), (locale) => ({
  locale,
}));

const FormattedMessage: React.FC<IFormattedMessageProps> = ({
  scope,
  options,
  children,
  customFontFamily,
  ...textProps
}) => {
  const styles = useStyles();

  const { locale } = useSelector(stateSelector);

  return (
    <Text
      {...textProps}
      style={[
        styles.container,
        !customFontFamily && { fontFamily: fonts.POPINS_REGULAR },
        customFontFamily && {
          fontFamily: fonts[customFontFamily],
        },
        textProps.style,
      ]}>
      {scope ? i18n.t(scope, { locale, ...options }) : children}
    </Text>
  );
};

const useStyles = makeStyleSheet((theme) => ({
  container: { color: theme.colors.text?.primary },
}));

export interface IFormattedMessageProps extends TextProps {
  scope?: string | null;
  options?: Object;
  customFontFamily?: FONT_TYPES;
}

export { FormattedMessage };
