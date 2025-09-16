import { View, Text, Animated, Easing, Platform } from 'react-native';
import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { ICardListProps } from 'screens/PaymentPageScreen/components/CardList';
import useTheme from 'hooks/useTheme';
import { Picker } from '@react-native-picker/picker';
import { usePostCodeContainerSlice } from 'containers/PostCodeContainer/slice';
import { useSelector } from 'react-redux';
import { Item } from 'react-native-paper/lib/typescript/src/components/Drawer/Drawer';

const AddressPicker = forwardRef<IAddressPickerRef, IAddressPickerProps>(
  ({ selectedAddress, setSelectedAddress, setValue }, ref) => {
    const theme = useTheme();
    const [addressOpened, setAddressOpened] = useState(false);
    const animAddress = useRef(new Animated.Value(0)).current;
    const opacityAddress = animAddress.interpolate({
      inputRange: [0, 200],
      outputRange: [0, 1],
    });
    function toggleAddress() {
      if (!addressOpened) openingAddress.start();
      else closingAddress.start();
      setAddressOpened(!addressOpened);
    }
    const { selectors: PostCodeContainerSelector } =
      usePostCodeContainerSlice();

    const AllAddresses = useSelector(PostCodeContainerSelector.allAddresses);

    useEffect(() => {}, []);

    useImperativeHandle(ref, () => ({
      toggleAddress,
    }));

    const openingAddress = Animated.timing(animAddress, {
      toValue: Platform.OS === 'ios' ? 220 : 50,
      duration: 300,
      easing: Easing.ease,
      useNativeDriver: false,
    });

    const closingAddress = Animated.timing(animAddress, {
      toValue: 0,
      duration: 300,
      easing: Easing.ease,
      useNativeDriver: false,
    });

    return (
      <Animated.View style={{ height: animAddress, opacity: opacityAddress }}>
        <Picker
          selectedValue={selectedAddress}
          onValueChange={(itemValue) => {
            setSelectedAddress(itemValue);
            setValue?.('address', itemValue);
          }}
          itemStyle={{
            borderTopWidth: 1,
            borderTopColor: '#000',
            borderBottomWidth: 1,
            borderBottomColor: '#000',
          }}>
          {/* {AllAddresses.addresses.map((address, index) => (
            <Picker.Item key={index} label={address} value={address} />
          ))} */}
          {AllAddresses?.addresses?.length !== undefined ? (
            AllAddresses?.addresses?.map((address: string, index: number) => {
              const addressParts = address.trim().replace(/,/g, '').split(' ');
              addressParts.pop(); // Удалить последний элемент массива
              const formattedAddress = addressParts.join(' ');
              return (
                <Picker.Item
                  key={index}
                  label={formattedAddress}
                  value={formattedAddress}
                />
              );
            })
          ) : (
            <Picker.Item
              label={'Enter your post code'}
              value={'Enter your post code'}
            />
          )}
        </Picker>
      </Animated.View>
    );
  },
);

export interface IAddressPickerRef {
  toggleAddress: () => void;
}

export interface IAddressPickerProps {
  id: string;
  selectedAddress: string;
  setSelectedAddress: (value: string) => void;
  setValue?: (key: string, value: any) => void;
}

export interface AddressData {
  adresses: string[];
}

export default AddressPicker;
