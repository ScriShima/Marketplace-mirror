import React, { useEffect, useMemo } from 'react';
import { FlatList } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';

import { useDispatch, useSelector } from 'react-redux';
import { useStaffListContainerSlice } from 'containers/StaffListContainer/slice';
import {
  IStaffList,
  IStaffListContainerStateLoading,
} from 'containers/StaffListContainer/slice/types';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import { IBooking } from 'containers/CurrentBooking/slice/types';

import { useCurrentBookingHelperSlice } from 'containers/CurrentBookingHelper/slice';
import { IStaffAvailability } from 'containers/CurrentBookingHelper/slice/types';

import HorizontalStaffComponent from '../HorizontalStaffComponent';
import HorizontalStaffListLoader from '../HorizontalStaffListLoader';

const StaffListComponent: React.FC<IStaffListComponentProps> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const { actions: staffListActions, selectors: staffListSelectors } =
    useStaffListContainerSlice();
  const { actions: currentBookingActions, selectors: currentBookingSelectors } =
    useCurrentBookingSlice();
  const {
    actions: currentBookingHelperActions,
    selectors: currentBookingHelperSelectors,
  } = useCurrentBookingHelperSlice();

  const staffAvailabilities = useSelector(
    currentBookingHelperSelectors.bookingAvailabilities,
  ) as IStaffAvailability;

  const {
    date: selectedDate,
    time: selectedTime,
    location,
  } = useSelector(currentBookingSelectors.booking) as IBooking;

  const staffList = useSelector(staffListSelectors.staffList) as IStaffList;
  const filteredStaffList = useMemo(
    () =>
      staffList.filter((staff) => {
        if (staff.user_type === 'receptionist' || staff.state !== 'active')
          return false;
        const staffAvailability = staffAvailabilities.find(
          (staffAv) => staffAv.staff.staff_id === staff.id,
        );
        if (staffAvailability) {
          if (staffAvailability.hours.includes(selectedTime)) {
            return true;
          }
        }
        return false;
      }),
    [staffList, staffAvailabilities],
  );

  const loading = useSelector(
    staffListSelectors.loading,
  ) as IStaffListContainerStateLoading;

  useEffect(() => {
    dispatch(staffListActions.getStaffList({}));
  }, []);

  const actualStaffList = useMemo(() => {
    let localStaffList = filteredStaffList;
    if (
      !loading.staffList &&
      (!location?.business_alias || filteredStaffList.length === 0)
    ) {
      localStaffList = [
        {
          id: '-1',
          nickname: 'No preference',
          name: '',
          surname: '',
          full_name: '',
          user_type: 'Maximum availability',
          image_file: '',
          state: '',
          user_type_title: '',
          sr_value: '',
        },
      ].concat(filteredStaffList);
    }
    return localStaffList;
  }, [loading.staffList, filteredStaffList.length]);

  useEffect(() => {
    dispatch(
      currentBookingActions.setStaff({
        staff: {
          id: '0',
          nickname: 'No preference',
          name: '',
          surname: '',
          full_name: '',
          user_type: 'Maximum availability',
          image_file: '',
          state: '',
          user_type_title: '',
          sr_value: '',
        },
      }),
    );
  }, []);

  return (
    <>
      {/* <FormattedMessage
        style={{ padding: theme.space.s }}
        {...messages.selectStaff}
      /> */}
      {loading.staffList ? (
        <HorizontalStaffListLoader />
      ) : (
        <FlatList
          showsVerticalScrollIndicator={false}
          data={actualStaffList}
          keyExtractor={(item, index) => item.id + index}
          renderItem={({ item: staff, index }) => {
            return (
              <HorizontalStaffComponent
                staff={staff}
                last={index == staffList.length}
              />
            );
          }}
        />
      )}
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export interface IStaffListComponentProps {}
export default StaffListComponent;
