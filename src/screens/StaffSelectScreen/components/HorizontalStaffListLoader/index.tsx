import React from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';

const HorizontalStaffListLoader: React.FC<
  IHorizontalStaffListLoaderProps
> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  return (
    <>
      <View style={{ flex: 1 }}>
        <SkeletonPlaceholder backgroundColor={theme.colors.backgroundDarker}>
          <SkeletonPlaceholder.Item
            marginTop={theme.space.s}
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
                width={theme.dimensions.width - 20}
                height={60}
                marginHorizontal={10}
                borderRadius={4}
                marginVertical={10}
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
export interface IHorizontalStaffListLoaderProps {}
export default HorizontalStaffListLoader;
