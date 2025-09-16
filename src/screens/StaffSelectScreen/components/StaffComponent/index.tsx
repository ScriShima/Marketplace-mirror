import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Octicons from 'react-native-vector-icons/Octicons';
import { useDispatch, useSelector } from 'react-redux';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import { IStaff } from 'containers/StaffListContainer/slice/types';
import { IBooking } from 'containers/CurrentBooking/slice/types';
import FastImage from 'react-native-fast-image';

const StaffComponent: React.FC<IStaffComponentProps> = ({ staff }) => {
  const { id, nickname, sr_value, image_file } = staff;
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const { actions: currentBookingActions, selectors: currentBookingSelectors } =
    useCurrentBookingSlice();

  const { staff: selectedStaff } = useSelector(
    currentBookingSelectors.booking,
  ) as IBooking;
  const selected = selectedStaff?.id === id;

  const [imageLoadError, setImageLoadError] = useState<boolean>(false);

  return (
    <TouchableOpacity
      style={[styles.container, selected && styles.containerSelected]}
      onPress={() => {
        dispatch(currentBookingActions.setStaff({ staff }));
      }}>
      {imageLoadError ? (
        <>
          <View
            style={[
              styles.image,
              {
                backgroundColor: theme.colors.grayColor,
                justifyContent: 'center',
                alignItems: 'center',
              },
            ]}>
            <Octicons
              name="feed-person"
              size={40}
              color={theme.colors.background}
            />
          </View>
        </>
      ) : (
        <FastImage
          source={{ uri: image_file }}
          style={styles.image}
          onError={() => {
            setImageLoadError(true);
          }}
        />
      )}

      <Text numberOfLines={2} style={styles.nickName}>
        {nickname}
      </Text>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'flex-end',
          paddingRight: theme.space.s,
        }}>
        <Text style={styles.ratings}>{sr_value}</Text>
        <AntDesign name="star" size={15} color={theme.colors.primary} />
      </View>
    </TouchableOpacity>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    flex: 1 / 4,
    margin: theme.space.xs,
    paddingVertical: theme.space.xxs,
  },
  containerSelected: {
    flex: 1 / 4,
    margin: theme.space.xs - 2,
    paddingVertical: theme.space.xxs,
    borderRadius: theme.space.xs,
    borderColor: theme.colors.primary,
    borderWidth: 2,
    backgroundColor: `${theme.colors.primary}30`,
  },
  image: {
    width: 50,
    height: 50,
    borderRadius: theme.space.xs,
    alignSelf: 'center',
  },
  nickName: {
    height: 22,
    alignSelf: 'center',
  },
  ratings: { color: theme.colors.primary },
}));

export interface IStaffComponentProps {
  staff: IStaff;
}
export default StaffComponent;
