import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import AboutComponent from 'screens/LocationDetailsScreen/components/v2/AboutComponent';
import { useLocationsContainerSlice } from 'containers/LocationsContainer/slice';
import { useDispatch, useSelector } from 'react-redux';
import { ILocation } from 'containers/LocationsContainer/slice/types';
import LocationExtendedDetailsScreen from 'screens/LocationExtendedDetailsScreen';
import { ScrollView } from 'react-native-gesture-handler';
import { useStaffListContainerSlice } from 'containers/StaffListContainer/slice';
import { IStaffList } from 'containers/StaffListContainer/slice/types';
import StaffAbout from 'screens/LocationDetailsScreen/components/v2/StaffAbout';

const AboutScreen: React.FC<IAboutScreenProps> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();

  const { actions: staffListActions, selectors: staffListSelectors } =
    useStaffListContainerSlice();
  const staffList = useSelector(staffListSelectors.staffList) as IStaffList;

  const { selectors: locationContainerSelectors } =
    useLocationsContainerSlice();
  const location = useSelector(
    locationContainerSelectors.location,
  ) as ILocation;

  useEffect(() => {
    dispatch(staffListActions.getStaffList({}));
  }, []);

  return (
    <>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <LocationExtendedDetailsScreen />
        <AboutComponent location={location} />
        <StaffAbout staffList={staffList}></StaffAbout>
      </ScrollView>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    paddingBottom: theme.insets.bottom,
    backgroundColor: theme.colors.background,
  },
}));
export interface IAboutScreenProps {}
export default AboutScreen;
