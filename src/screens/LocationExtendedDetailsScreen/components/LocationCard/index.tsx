import React from 'react';
import { View } from 'react-native';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useTheme } from 'hooks/useTheme';
import Carousel from 'react-native-snap-carousel';
import InfoCard from '../infoCard';
import OpenCloseTimeComponent from '../OpenCloseTimeComponent';
import FastImage from 'react-native-fast-image';
const LocationCard = ({ location }: { location: any }) => {
  const theme = useTheme();
  const styles = makeStyles();
  return (
    <View style={{ backgroundColor: theme.colors.background, flex: 1 }}>
      <View style={{ backgroundColor: theme.colors.background }}>
        <View>
          <InfoCard location={location} />
        </View>
        <OpenCloseTimeComponent />

        <View style={{ paddingVertical: theme.space.m }}>
          <Carousel
            autoplay
            loop
            data={location.pictures}
            renderItem={({ item, index }) => {
              return (
                <View key={index}>
                  <FastImage
                    style={{
                      width: 200,
                      height: 200,
                    }}
                    source={{ uri: item }}
                  />
                </View>
              );
            }}
            sliderWidth={400}
            itemWidth={200}
          />
        </View>
      </View>
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
  text: { color: theme.colors.textColor },
  titleHolder: {
    borderTopRightRadius: 50,
    borderBottomRightRadius: 50,
    position: 'absolute',
    top: 210,
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.space.m,
  },
  title: {
    color: theme.colors.background,
    fontSize: 26,
    fontWeight: '700',
    paddingVertical: 6,
    minWidth: 200,
    textAlign: 'center',
  },
  rating: {
    backgroundColor: '#71b95e',
    width: 60,
    borderRadius: 4,
    position: 'absolute',
    top: 200,
    alignContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
    left: 210,
  },
}));
export default LocationCard;
