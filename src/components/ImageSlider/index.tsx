import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleProp,
  ViewStyle,
  Image,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { SliderBox } from 'react-native-image-slider-box';
import Carousel from 'react-native-reanimated-carousel';
import { he, th } from 'date-fns/locale';
import { useSharedValue } from 'react-native-reanimated';

const ImageSlider: React.FC<IImageSliderProps> = ({
  onPress,
  data,
  width,
  height,
  autoPlay,
  style,
}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const [isVertical, setIsVertical] = React.useState(false);
  const [pagingEnabled, setPagingEnabled] = React.useState<boolean>(true);
  const [snapEnabled, setSnapEnabled] = React.useState<boolean>(true);
  const PAGE_WIDTH = theme.dimensions.width;
  const progressValue = useSharedValue<number>(0);

  return (
    <View style={{ alignItems: 'center' }}>
      <Carousel
        loop
        width={width}
        height={height}
        autoPlay={autoPlay}
        data={data}
        scrollAnimationDuration={1000}
        onSnapToItem={(index) => console.log('current index', index)}
        renderItem={({ item, index }) => (
          <View style={{ width: width, height: height }}>
            <Image
              style={{ width: width, height: height }}
              source={{ uri: item }}
            />
          </View>
        )}
      />
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export interface IImageSliderProps {
  data: Array<string>;
  width: number;
  height: number;
  autoPlay: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}
export default ImageSlider;

//     {/* <SliderBox
//   disabled={disabled}
//   disableOnPress={!onPress}
//   onCurrentImagePressed={disabled ? undefined : onPress}
//   images={data}
//   sliderBoxHeight={height}
//   parentWidth={width}
//   ImageComponentStyle={[
//     !noBorderRadius && {
//       borderRadius: noBorderBottom ? theme.space.s : 15,
//       borderBottomLeftRadius: noBorderBottom ? 0 : 15,
//       borderBottomRightRadius: noBorderBottom ? 0 : 15,
//       marginTop: noBorderBottom ? 0 : 5,
//     },
//     style,
//   ]}
//   autoplay
//   circleLoop
//   imageLoadingColor="grey"
//   dotColor="white"
//   inactiveDotColor="rgba(0, 0, 0, 0)"
//   resizeMode={'cover'}
//   dotStyle={{
//     width: 10,
//     height: 10,
//     borderRadius: 20,
//     // marginHorizontal: 0,
//     // padding: 0,
//     // margin: 0,
//     borderWidth: 1.5,
//     borderColor: theme.colors.background,
//   }}
// /> */}
