import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';

const LocationsLoader: React.FC<ILocationsLoaderProps> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  return (
    <>
      <SafeAreaView
        style={{ flex: 1, backgroundColor: theme.colors.background }}>
        {Array.from({ length: 4 }, (x, i) => (
          <View key={i}>
            <SkeletonPlaceholder
              backgroundColor={theme.colors.backgroundDarker}>
              <SkeletonPlaceholder.Item
                width={theme.dimensions.width - theme.space.s * 2}
                marginLeft={theme.space.s}
                height={30}
                marginVertical={theme.space.xs}
                borderRadius={4}
              />
            </SkeletonPlaceholder>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {Array.from({ length: 4 }, (x, i) => {
                return (
                  <SkeletonPlaceholder
                    backgroundColor={theme.colors.backgroundDarker}>
                    <SkeletonPlaceholder.Item
                      key={i}
                      width={theme.dimensions.width - theme.space.s * 2}
                      marginLeft={theme.space.s}
                      height={300}
                      marginVertical={theme.space.xs}
                      borderRadius={4}
                    />
                  </SkeletonPlaceholder>
                );
              })}
            </ScrollView>
          </View>
        ))}
      </SafeAreaView>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export interface ILocationsLoaderProps {}
export default LocationsLoader;
