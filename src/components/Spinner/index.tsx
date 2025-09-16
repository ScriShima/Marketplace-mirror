import { View, ActivityIndicator } from 'react-native';
import React from 'react';
import useTheme from 'hooks/useTheme';
import { Dimensions } from 'react-native';

const { height: screenHeight } = Dimensions.get('window');

const Spinner: React.FC<ISpinner> = () => {
  const theme = useTheme();

  return (
    <View
      style={[
        {
          flex: 1,
          height: screenHeight * 0.9,
          alignItems: 'center',
          justifyContent: 'center',
        },
      ]}>
      <ActivityIndicator size={'large'} color={theme.colors.primary} />
    </View>
  );
};

export interface ISpinner {}

export default Spinner;
