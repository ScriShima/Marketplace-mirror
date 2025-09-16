import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Pressable,
  FlatList,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import { IService } from 'containers/ServicesContainer/slice/types';
import { useCurrencyContainerSlice } from 'containers/CurrencyContainer/slice';
import { useDispatch, useSelector } from 'react-redux';
import { ICurrency } from 'containers/CurrencyContainer/slice/types';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import {
  IBooking,
  IBookingService,
} from 'containers/CurrentBooking/slice/types';
import AnimatedCheckbox from 'react-native-checkbox-reanimated';
import { translate } from 'i18n';
import messages from 'screens/ExploreScreen/messages';
import { FormattedMessage } from 'components/FormattedMessage';
import ServiceComponent from 'screens/BookingDetailsScreen/ServiceComponent';
import Ionicons from 'react-native-vector-icons/Ionicons';

const SearchedServices: React.FC<ISearchedServicesProps> = ({
  searchServices,
}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const { actions: currentBookingActions, selectors: currentBookingSelectors } =
    useCurrentBookingSlice();
  const { services: selectedServices } = useSelector(
    currentBookingSelectors.booking,
  ) as IBooking;

  const [showAllServices, setShowAllServices] = useState(false);

  const showedServices = showAllServices
    ? searchServices
    : searchServices.slice(0, 5);

  function onAdd(item: any) {
    dispatch(
      currentBookingActions.addService({
        service: item as IService,
      }),
    );
  }

  function onRemove(item: any) {
    dispatch(
      currentBookingActions.deleteService({
        service: item as IService,
      }),
    );
  }
  return (
    <>
      <FormattedMessage
        customFontFamily="POPPINS_BOLD"
        style={{ paddingHorizontal: theme.space.s }}
        {...messages.latestSearch}></FormattedMessage>
      <FlatList
        renderItem={({ item }) => {
          const checked =
            selectedServices.findIndex((srv) => srv.id == item.id) !== -1;
          return (
            <ServiceComponent
              checked={checked}
              onAdd={() => {
                checked ? onRemove(item) : onAdd(item);
              }}
              service={item}></ServiceComponent>
          );
        }}
        data={showedServices}></FlatList>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  ShowMoreMainView: {
    marginVertical: theme.space.s,
    borderWidth: 0.5,
    padding: theme.space.xs,
    flexDirection: 'row',
    justifyContent: 'center',
    width: theme.dimensions.width * 0.9,
    alignSelf: 'center',
    alignItems: 'center',
    borderRadius: theme.space.xs,
    borderColor: '#8384A180',
  },
  showmoreIcon: {
    marginHorizontal: theme.space.xs,
  },
}));
export interface ISearchedServicesProps {
  searchServices: any;
}
export default React.memo(SearchedServices);
