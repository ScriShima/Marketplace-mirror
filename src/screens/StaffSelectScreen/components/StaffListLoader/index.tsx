import React from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';

const StaffListLoader: React.FC<IStaffListLoaderProps> = ({}) => {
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
          {Array.from({ length: 5 }, (x, j) => {
            return (
              <SkeletonPlaceholder.Item
                key={j}
                marginTop={theme.space.s}
                flexDirection="row">
                {Array.from({ length: 4 }, (x, i) => {
                  return (
                    <SkeletonPlaceholder.Item
                      key={i}
                      width={theme.dimensions.width / 5}
                      height={100}
                      marginHorizontal={theme.dimensions.width / 45}
                      borderRadius={4}
                    />
                  );
                })}
              </SkeletonPlaceholder.Item>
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
export interface IStaffListLoaderProps {}
export default StaffListLoader;
