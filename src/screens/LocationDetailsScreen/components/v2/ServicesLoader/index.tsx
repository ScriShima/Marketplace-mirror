import React from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';

const ServicesLoader: React.FC<IServicesLoaderProps> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  return (
    <>
      <View style={{ flex: 1 }}>
        <SkeletonPlaceholder backgroundColor={theme.colors.backgroundDarker}>
          <SkeletonPlaceholder.Item
            marginVertical={theme.space.s}
            width={150}
            height={20}
            borderRadius={4}
          />
        </SkeletonPlaceholder>
        <SkeletonPlaceholder backgroundColor={theme.colors.backgroundDarker}>
          {Array.from({ length: 8 }, (x, i) => {
            return (
              <SkeletonPlaceholder.Item
                key={i}
                width={theme.dimensions.width - theme.space.s * 2}
                marginLeft={theme.space.s}
                height={50}
                marginVertical={theme.space.xs}
                borderRadius={4}
              />
            );
          })}
        </SkeletonPlaceholder>
      </View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export interface IServicesLoaderProps {}
export default ServicesLoader;
