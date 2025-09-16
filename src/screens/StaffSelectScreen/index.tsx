import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import StaffListComponent from './components/StaffListComponent';
import BookNowComponent from 'components/BookNowComponent';
import { useStaffListContainerSlice } from 'containers/StaffListContainer/slice';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import { useDispatch, useSelector } from 'react-redux';
import { IBooking } from 'containers/CurrentBooking/slice/types';
import { useCurrentBookingHelperSlice } from 'containers/CurrentBookingHelper/slice';
import { translate } from 'i18n';
import messages from './messages';

const StaffSelectScreen: React.FC<IStaffSelectScreenProps> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const { actions: currentBookingActions, selectors: currentBookingSelectors } =
    useCurrentBookingSlice();

  const { staff: selectedStaff } = useSelector(
    currentBookingSelectors.booking,
  ) as IBooking;

  // const { actions: currentBookingHelperActions } =
  //   useCurrentBookingHelperSlice();
  // useEffect(() => {
  //   dispatch(currentBookingHelperActions.setBookingstep({ step: 3 }));
  // });

  return (
    <>
      <View style={styles.container}>
        <StaffListComponent />
        <BookNowComponent
          customButtonTitle={translate(
            messages.selectStaff.scope,
            messages.selectStaff.options,
          )}
          step={3}
          buttonDisabled={!!Number(selectedStaff?.id) ? false : true}
        />
      </View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    flex: 1,
    paddingBottom: 70 + theme.insets.bottom,
    backgroundColor: theme.colors.background,
  },
}));
export interface IStaffSelectScreenProps {}
export default StaffSelectScreen;
