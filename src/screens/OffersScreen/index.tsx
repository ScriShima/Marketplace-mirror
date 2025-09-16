import useTheme from 'hooks/useTheme';
import React, { useEffect, useRef, useState } from 'react';
import {
  Text,
  SafeAreaView,
  View,
  TextInput,
  Button,
  Alert,
  TouchableOpacity,
} from 'react-native';

import { makeStyleSheet } from 'utils/makeStyleSheet';

import { ScrollView } from 'react-native-gesture-handler';
import { useDispatch, useSelector } from 'react-redux';

import LocationsListByTypesComponent from './components/LocationsListByTypesComponent';
import { useRoute } from '@react-navigation/native';
import { useAddressesContainerSlice } from 'containers/AddressesContainer/slice';

const OffersScreen: React.FC<IOffersScreenProps> = (props) => {
  const route = useRoute();
  // const address = route?.params?.data;
  const theme = useTheme();
  const styles = makestyles();
  const dispatch = useDispatch();
  const { actions: addressesActions, selectors: addressesSelectors } =
    useAddressesContainerSlice();

  // useEffect(() => {
  //   console.log(address, 'ADDRESS---------------------------------------');
  //   if (address) {
  //     dispatch(addressesActions.addAddress({ ...address }));
  //   }
  // }, []);

  return (
    <>
      <SafeAreaView style={styles.container}>
        {/* <Text>
          {' '}
          * Search Box * Slider Exclusif Offers : TO BE EXPLAINED * Clinic
          Offers : TO BE EXPLAINED * Spa Offers : TO BE EXPLAINED * Salon offers
          : TO BE EXPLAINED?
        </Text> */}
        <LocationsListByTypesComponent />
      </SafeAreaView>
    </>
  );
};

const makestyles = makeStyleSheet((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingTop: theme.insets.top,
  },
}));

export interface IOffersScreenProps {}
export default OffersScreen;
