import { View, Text, Animated } from 'react-native';
import React, { useEffect, useRef } from 'react';
import SearchModalComponent from '../SearchModalComponent';
import { useDispatch } from 'react-redux';
import useTheme from 'hooks/useTheme';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { SCREENS } from 'navigators/constants';

export default function HeaderSearchComponent({ keyword, handleSearch, show }) {
  const dispatch = useDispatch();
  const theme = useTheme();
  const translateAnim = useRef(
    new Animated.Value(-theme.dimensions.height - 70),
  ).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const { actions: navigationActions } = useNavigationProviderSlice();

  useEffect(() => {
    if (show) {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
      Animated.timing(translateAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(translateAnim, {
        toValue: -theme.dimensions.height - 70,
        duration: 500,
        useNativeDriver: true,
      }).start();
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }).start();
    }
  }, [show]);

  return (
    <Animated.View
      style={{
        zIndex: !!keyword ? 1 : -1,
        height: theme.dimensions.height,
        width: theme.dimensions.width,
        top: 70 + theme.insets.top,
        position: 'absolute',
        opacity: fadeAnim,
        backgroundColor: theme.colors.background,
        transform: [{ translateY: translateAnim }],
      }}>
      <SearchModalComponent
        goToSearch={() =>
          dispatch(
            navigationActions.navigate({
              screen: SCREENS.LOCATIONS_SEARCH_SCREEN as never,
              params: { icon: true },
            }),
          )
        }
        inputValue={keyword}
        onSetText={(text) => handleSearch(text)}
      />
    </Animated.View>
  );
}
