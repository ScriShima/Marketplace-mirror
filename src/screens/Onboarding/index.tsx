import React from 'react';
import { View } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';

import OnboardingSwiper from 'react-native-onboarding-swiper';
import FastImage from 'react-native-fast-image';

const Onboarding: React.FC<IOnboardingProps> = ({ onDone }) => {
  const theme = useTheme();
  const styles = makeStyles();
  return (
    <>
      <View
        style={{
          position: 'absolute',
          top: theme.insets.top + 10,
          left: 10,
          zIndex: 1,
          borderRadius: 10,
          overflow: 'hidden',
        }}>
        <FastImage
          style={{ width: 100, height: 100 }}
          source={require('../../assets/logoSmall.png')}
        />
      </View>
      <OnboardingSwiper
        onDone={onDone}
        onSkip={onDone}
        pages={[
          {
            backgroundColor: theme.colors.secondary || '#fff',
            image: <></>,
            title: 'Onboarding first',
            subtitle: 'Hey, its OOOT.com',
          },
          {
            backgroundColor: theme.colors.primary || '#fff',
            image: <></>,
            title: 'Onboarding second',
            subtitle: 'Try to order something',
          },
          {
            backgroundColor: theme.colors.contrast || '#fff',
            image: <></>,
            title: 'Onboarding last',
            subtitle: 'And we will connect you to the clinic',
          },
        ]}
      />
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: { paddingHorizontal: theme.space.s, marginTop: theme.space.s },
  title: { fontSize: theme.fontSizes.h2.md, textAlign: 'center' },
  text: { fontSize: theme.fontSizes.medium },
  textHighlighted: {
    fontSize: theme.fontSizes.medium,
    color: theme.colors.primary,
  },
  emailButton: {
    padding: 0,
    marginBottom: -3,
    alignItems: 'center',
    justifyContent: 'center',
  },
}));
export interface IOnboardingProps {
  onDone: () => any;
}
export default Onboarding;
