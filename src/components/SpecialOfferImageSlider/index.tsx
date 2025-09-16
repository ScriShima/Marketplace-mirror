import React from 'react';
import { View, TouchableOpacity, Image, Pressable } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { FormattedMessage } from 'components/FormattedMessage';
import Carousel from 'react-native-reanimated-carousel';
import { useSharedValue } from 'react-native-reanimated';
import PaginationItem from 'components/PaginationComponent';

const SpecialOfferImageSlider: React.FC<IImageSliderProps> = ({
  onPress,
  data,
  width,
  height,
}) => {
  const AboveElementComponent = ({ index }: { index: number }) => {
    return (
      <View style={[styles.blackoutView, { height: height }]}>
        <View style={styles.textView}>
          {data[index].code && (
            <View style={styles.codeView}>
              <FormattedMessage style={styles.codeText}>
                USE CODE: {data[index].code}
              </FormattedMessage>
            </View>
          )}
          {data[index].description && (
            <FormattedMessage
              style={{
                paddingHorizontal: theme.space.m,
                paddingBottom: theme.space.l,
                color: '#fff',
                fontSize: theme.fontSizes.xsmall,
                fontWeight: '500',
                ...theme.defaultShadow,
              }}>
              {data[index].description}
            </FormattedMessage>
          )}
        </View>
      </View>
    );
  };
  const theme = useTheme();
  const styles = makeStyles();
  const progressValue = useSharedValue<number>(0);

  return (
    <View style={{ alignItems: 'center' }}>
      <Carousel
        loop
        width={width}
        pagingEnabled={true}
        height={height}
        autoPlay={true}
        autoPlayInterval={3000}
        data={data.map((item) => item.image)}
        mode="parallax"
        onProgressChange={(_, absoluteProgress) =>
          (progressValue.value = absoluteProgress)
        }
        modeConfig={{
          parallaxScrollingScale: 0.9,
          parallaxScrollingOffset: 50,
        }}
        scrollAnimationDuration={1000}
        renderItem={({ item, index }) => (
          <>
            <Pressable
              onPress={onPress}
              style={{
                width: width,
                height: height,
                borderRadius: theme.space.xs,
              }}>
              <Image
                style={{
                  width: width,
                  height: height,
                  borderRadius: theme.space.s,
                }}
                source={{ uri: item }}
              />

              <AboveElementComponent index={index} />
            </Pressable>
          </>
        )}
      />
      {!!progressValue && (
        <View style={styles.pagination}>
          {data.map((item, index) => {
            return (
              <PaginationItem
                backgroundColor={theme.colors.contrast}
                dotColor={theme.colors.primary}
                animValue={progressValue}
                index={index}
                key={index}
                size={5}
                length={data.length}
              />
            );
          })}
        </View>
      )}
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  pagination: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 100,
    alignSelf: 'center',
  },
  blackoutView: {
    position: 'absolute',
    zIndex: 1,
    width: '100%',
    backgroundColor: '#00000044',
    borderRadius: theme.space.s,
  },
  textView: {
    position: 'absolute',
    bottom: 0,
    zIndex: 1,
    width: '100%',
    height: 80,
  },
  codeView: {
    marginHorizontal: theme.space.m,
    paddingVertical: theme.space.xs,
    borderRadius: theme.space.s,
    backgroundColor: '#00000088',
    alignItems: 'center',
  },
  codeText: {
    fontWeight: 'bold',
    color: '#fff',
  },
}));
export interface IImageSliderProps {
  data: { image: string; code: string; description: string }[];
  width: number;
  height: number;
  noBorderBottom?: boolean;
  onPress?: () => void;
}
export default SpecialOfferImageSlider;
