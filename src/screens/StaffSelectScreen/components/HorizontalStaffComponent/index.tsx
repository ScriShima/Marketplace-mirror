import React, { memo, useState } from 'react';
import { View, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Octicons from 'react-native-vector-icons/Octicons';
import { useDispatch, useSelector } from 'react-redux';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import { IStaff } from 'containers/StaffListContainer/slice/types';
import { IBooking } from 'containers/CurrentBooking/slice/types';
import { FormattedMessage } from 'components/FormattedMessage';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FastImage from 'react-native-fast-image';

const HorizontalStaffComponent: React.FC<IHorizontalStaffComponentProps> = ({
  staff,
  last,
  onPress,
  disabled,
}) => {
  const { id, nickname, sr_value, image_file, user_type } = staff;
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
      style={[
        styles.container,
        selected && styles.containerSelected,
        last && { borderColor: theme.colors.background },
      ]}
      disabled={disabled}
      onPress={() => {
        if (onPress) return onPress(staff);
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
              style={{ marginLeft: 1, marginTop: 1 }}
            />
          </View>
        </>
      ) : image_file ? (
        <FastImage
          source={{ uri: image_file }}
          style={styles.image}
          onError={() => {
            setImageLoadError(true);
          }}
        />
      ) : (
        <Ionicons size={50} name="md-people-circle-outline" />
      )}
      <View
        style={{
          flex: 1,
          padding: theme.space.xs,
          paddingLeft: theme.space.m,
        }}>
        <FormattedMessage numberOfLines={2} style={styles.nickName}>
          {nickname}
        </FormattedMessage>
        <FormattedMessage
          numberOfLines={2}
          style={{
            fontWeight: '400',
            color: theme.colors.grayColor,
          }}>
          {user_type}
        </FormattedMessage>
      </View>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'flex-end',
          paddingRight: theme.space.s,
        }}>
        <View style={{ flexDirection: 'row' }}>
          <AntDesign name="star" size={15} color={theme.colors.attention} />
          <FormattedMessage style={styles.ratings}>
            {sr_value || '5.0'}
          </FormattedMessage>
        </View>
      </View>
      {!disabled && (
        <Ionicons
          name="chevron-forward"
          color={theme.colors.textColor}
          size={20}
        />
      )}
    </TouchableOpacity>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: theme.space.s,
    paddingHorizontal: theme.space.s,
    marginHorizontal: theme.space.s,
    borderBottomWidth: 0.5,
    borderColor: theme.colors.grayColor,
  },
  containerSelected: {
    backgroundColor: `${theme.colors.primary}30`,
  },
  image: {
    width: 50,
    height: 50,
    borderRadius: 50,
    alignSelf: 'center',
  },
  nickName: {
    marginBottom: theme.space.xs,
    fontWeight: '700',
  },
  ratings: {
    color: theme.colors.attention,
    paddingHorizontal: theme.space.xs,
    fontWeight: '700',
  },
}));

export interface IHorizontalStaffComponentProps {
  staff: IStaff;
  last: boolean;
  onPress?: (staff: IStaff) => void;
  disabled?: boolean;
}
export default memo(HorizontalStaffComponent);
