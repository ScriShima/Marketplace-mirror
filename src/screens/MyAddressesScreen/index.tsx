import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import ListClientAddressesComponent from './components/ListClientAddressesComponent';
import AddAddressComponent from './components/AddAddressComponent';
const MyAddressesScreen: React.FC<IMyAddressesScreenProps> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const [isAddAddress, setIsAddAddress] = useState(false);
  const [address, setAddress] = useState(undefined);
  return (
    <>
      <SafeAreaView>
        {isAddAddress ? (
          <AddAddressComponent
            address={address}
            listAddresses={() => {
              setIsAddAddress(false);
              setAddress(undefined);
            }}
          />
        ) : (
          <ListClientAddressesComponent
            onAddAddress={(address) => {
              setAddress(address);
              setIsAddAddress(true);
            }}
          />
        )}
      </SafeAreaView>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export interface IMyAddressesScreenProps {}
export default MyAddressesScreen;
