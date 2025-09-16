import React from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';

const LocationLoader: React.FC<ILocationLoaderProps> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  return (
    <>
      <View style={{ flex: 1 }}>
        <SkeletonPlaceholder backgroundColor={theme.colors.backgroundDarker}>
          <SkeletonPlaceholder.Item
            width={theme.dimensions.width}
            height={200}
          />
        </SkeletonPlaceholder>

        <SkeletonPlaceholder backgroundColor={theme.colors.backgroundDarker}>
          <SkeletonPlaceholder.Item
            marginTop={theme.space.s}
            flexDirection="row">
            {Array.from({ length: 3 }, (x, i) => {
              return (
                <SkeletonPlaceholder.Item
                  key={i}
                  width={theme.dimensions.width / 4}
                  height={100}
                  marginHorizontal={theme.dimensions.width / 24}
                  borderRadius={4}
                />
              );
            })}
          </SkeletonPlaceholder.Item>
        </SkeletonPlaceholder>

        <SkeletonPlaceholder backgroundColor={theme.colors.backgroundDarker}>
          <SkeletonPlaceholder.Item padding={theme.space.s}>
            {Array.from({ length: 4 }, (x, i) => {
              return (
                <SkeletonPlaceholder.Item
                  key={i}
                  marginTop={theme.space.s}
                  width={300}
                  height={20}
                  borderRadius={4}
                />
              );
            })}
          </SkeletonPlaceholder.Item>
        </SkeletonPlaceholder>
        <SkeletonPlaceholder backgroundColor={theme.colors.backgroundDarker}>
          <SkeletonPlaceholder.Item padding={theme.space.s}>
            {Array.from({ length: 4 }, (x, i) => {
              return (
                <SkeletonPlaceholder.Item
                  key={i}
                  marginTop={theme.space.s}
                  width={300}
                  height={20}
                  borderRadius={4}
                />
              );
            })}
          </SkeletonPlaceholder.Item>
        </SkeletonPlaceholder>
        <SkeletonPlaceholder backgroundColor={theme.colors.backgroundDarker}>
          <SkeletonPlaceholder.Item
            marginTop={theme.space.s}
            flexDirection="row">
            {Array.from({ length: 2 }, (x, i) => {
              return (
                <SkeletonPlaceholder.Item
                  key={i}
                  width={theme.dimensions.width / 2}
                  height={100}
                  marginHorizontal={theme.space.s}
                  borderRadius={theme.space.xs}
                />
              );
            })}
          </SkeletonPlaceholder.Item>
        </SkeletonPlaceholder>
      </View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export interface ILocationLoaderProps {}
export default LocationLoader;
