import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { FormattedMessage } from 'components/FormattedMessage';
import { ActionButton } from 'components/ActionButton';

export const EmptyComponentMessageBlock: React.FC<
  IEmptyComponentMessageBlockProps
> = ({ title, description, buttonTitle, onPress, customDescription }) => {
  const theme = useTheme();
  const styles = makeStyles();
  return (
    <View style={[styles.container]}>
      <View style={styles.textContainer}>
        <FormattedMessage
          customFontFamily="POPPINS_BOLD"
          style={styles.mainEmptyTitle}>
          {title}
        </FormattedMessage>
        {description && (
          <FormattedMessage
            customFontFamily="POPPINS_BOLD"
            style={styles.description}>
            {description}
          </FormattedMessage>
        )}
        {!!customDescription && customDescription}
      </View>
      {onPress && (
        <ActionButton
          buttonStyle={styles.buttonStyle}
          onPress={onPress}
          title={buttonTitle}></ActionButton>
      )}
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    marginHorizontal: theme.space.s,
    paddingHorizontal: theme.space.s,

    borderRadius: theme.space.s,
    ...theme.defaultShadow,
    backgroundColor: theme.colors.background,
  },
  textContainer: {
    paddingVertical: theme.space.xxxl,
  },
  mainEmptyTitle: {
    width: '100%',
    textAlign: 'center',
    fontSize: theme.fontSizes.h1.md,
    marginBottom: theme.space.l,
  },
  description: {
    textAlign: 'center',
    color: theme.colors.grayColor,
  },
  buttonStyle: {
    marginBottom: theme.space.m,
  },
}));

export interface IEmptyComponentMessageBlockProps {
  title: string;
  description?: string;
  buttonTitle?: string;
  onPress?: () => void;
  customDescription: any;
}
