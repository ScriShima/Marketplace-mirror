import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Platform,
  ViewStyle,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import { useDispatch, useSelector } from 'react-redux';
import { useReferalContainerSlice } from 'containers/ReferalContainer/slice';
import { CouponOffer } from 'containers/ReferalContainer/slice/types';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { useHistoryContainerSlice } from 'containers/HistoryContainer/slice';
import Carousel from 'react-native-reanimated-carousel';
import Animated, {
  AnimatedStyleProp,
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import PaginationItem from 'components/PaginationComponent';

interface ItemProps {
  index: number;
  animationValue: Animated.SharedValue<number>;
}

export type TAnimationStyle = (value: number) => AnimatedStyleProp<ViewStyle>;
const SpecialOffersEnlargeScreen: React.FC<
  ISpecialOffersEnlargeScreenProps
> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const progressValue = useSharedValue<number>(0);

  const {
    selectors: ReferalContainerSelectors,
    actions: ReferalContainerActions,
  } = useReferalContainerSlice();
  const { selectors: HistoryContainerSelectors } = useHistoryContainerSlice();
  const { actions: navigationActions } = useNavigationProviderSlice();

  let couponOffers = useSelector(
    ReferalContainerSelectors.couponOffers,
  ) as CouponOffer[];
  couponOffers = couponOffers.filter((item) => !item.is_expired);

  const AboveElementComponent = ({
    index,
    animationValue,
    image,
  }: {
    index: number;
    animationValue: any;
    image: string;
  }) => {
    const maskStyle = useAnimatedStyle(() => {
      const backgroundColor = interpolateColor(
        animationValue.value,
        [-1, 0, 1],
        ['#000000dd', 'transparent', '#000000dd'],
      );

      return {
        backgroundColor,
      };
    }, [animationValue]);
    return (
      <View style={{ flex: 1 }}>
        <Image style={styles.image} source={{ uri: image }} />
        <Animated.View
          pointerEvents={'none'}
          style={[styles.animatedView, maskStyle]}>
          <View style={styles.desctiptionView}>
            <Text style={styles.useCode}>
              USE CODE: {couponOffers[index].code}
            </Text>
            <Text style={styles.couponDescription}>
              {couponOffers[index].description}
            </Text>
          </View>
        </Animated.View>
      </View>
    );
  };
  const animationStyle: TAnimationStyle = React.useCallback((value: number) => {
    'worklet';

    const zIndex = interpolate(value, [-1, 0, 1], [10, 20, 30]);
    const translateX = interpolate(
      value,
      [-2, 0, 1],
      [-theme.dimensions.width, 0, theme.dimensions.width],
    );

    return {
      transform: [{ translateX }],
      zIndex,
    };
  }, []);

  return (
    <>
      <TouchableOpacity
        onPress={() => {
          dispatch(navigationActions.goBack({}));
        }}
        style={styles.cancelButton}>
        <Text style={styles.cancelButtonText}>+</Text>
      </TouchableOpacity>
      <Carousel
        loop
        width={theme.dimensions.width}
        pagingEnabled={true}
        height={theme.dimensions.height}
        autoPlay={true}
        autoPlayInterval={3000}
        data={couponOffers.map((item) => item.image)}
        onProgressChange={(_, absoluteProgress) =>
          (progressValue.value = absoluteProgress)
        }
        scrollAnimationDuration={500}
        renderItem={({ item, index, animationValue }) => (
          <>
            <AboveElementComponent
              index={index}
              animationValue={animationValue}
              image={item}
            />
          </>
        )}
        customAnimation={animationStyle}
      />
      {!!progressValue && (
        <View style={styles.pagination}>
          {couponOffers.map((item, index) => {
            return (
              <PaginationItem
                backgroundColor={'#00000044'}
                dotColor={theme.colors.primary}
                animValue={progressValue}
                index={index}
                key={index}
                size={7}
                length={couponOffers.length}
              />
            );
          })}
        </View>
      )}
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  cancelButton: {
    zIndex: 1,
    position: 'absolute',
    padding: theme.space.xxs,
    right: theme.space.s,
    top: theme.space.s,
    borderRadius: 50,
    backgroundColor: theme.colors.textColor,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: theme.fontSizes.h1.lg,
    lineHeight: theme.fontSizes.h1.lg,
    width: theme.space.xxl,
    height: theme.space.xxl,
    color: theme.colors.attention,
    transform: [{ rotate: '45deg' }],
    textAlign: 'center',
  },
  pagination: {
    position: 'absolute',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 100,
    alignSelf: 'center',
    top: '95%',
  },
  image: {
    width: theme.dimensions.width,
    height: theme.dimensions.height,
  },
  animatedView: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'red',
    alignItems: 'center',
  },
  desctiptionView: {
    alignItems: 'center',
    top: '75%',
    backgroundColor: '#00000044',
    height: 70,
    borderRadius: theme.space.s,
    width: '60%',
    justifyContent: 'center',
  },
  useCode: {
    fontWeight: 'bold',
    color: '#fff',
  },
  couponDescription: {
    fontWeight: '500',
    color: '#fff',
    fontSize: theme.fontSizes.xsmall,
    textAlign: 'center',
    textAlignVertical: 'center',
    marginTop: theme.space.s,
  },
}));

export interface ISpecialOffersEnlargeScreenProps {}
export default SpecialOffersEnlargeScreen;
