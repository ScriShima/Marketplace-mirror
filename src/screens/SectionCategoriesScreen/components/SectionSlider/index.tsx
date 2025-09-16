import React, { RefObject, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  SafeAreaView,
  Pressable,
  StatusBar,
  Image,
  ImageBackground,
  FlatList,
  Animated,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useLocationsContainerSlice } from 'containers/LocationsContainer/slice';
import { useDispatch, useSelector } from 'react-redux';
import Feather from 'react-native-vector-icons/Feather';

import JSONTree from 'react-native-json-tree';
import { ScrollView } from 'react-native-gesture-handler';
import {
  ILocation,
  ILocationsContainerStateLoading,
} from 'containers/LocationsContainer/slice/types';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { IBooking } from 'containers/CurrentBooking/slice/types';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import { useServicesContainerSlice } from 'containers/ServicesContainer/slice';
import BookNowComponent from 'components/BookNowComponent';

import {
  IService,
  IServicesCategoriesList,
  IServicesContainerStateLoading,
  IServicesSection,
  IServicesSectionsList,
} from 'containers/ServicesContainer/slice/types';
import { FormattedMessage } from 'components/FormattedMessage';
import ServicesSectionsItemComponent from 'screens/ExploreScreen/components/ServicesSectionsItemComponent';
import ServicesCategoryComponent from 'screens/LocationDetailsScreen/components/ServicesCategoryComponent';
import { useSearchLocationsContainerSlice } from 'containers/SearchLocationsContainer/slice';
// import ServicesLoader from './components/ServicesLoader';

const SectionSlider: React.FC<ISectionSliderProps> = ({
  choosenSection,
  onChoose,
  categories,
  icon,
  chooseOne,
}) => {
  const { selectors: servicesContainerSelectors } = useServicesContainerSlice();
  const { selectors: searchLocationsContainerSelectors } =
    useSearchLocationsContainerSlice();

  const servicesSections = useSelector(
    servicesContainerSelectors.servicesSections,
  ) as IServicesSectionsList;
  const servicesCategories = useSelector(
    servicesContainerSelectors.servicesCategories,
  ) as IServicesCategoriesList;
  const selectedSectionSelector = useSelector(
    searchLocationsContainerSelectors.selectedSection,
  ) as IServicesSection;
  const selectedSectionsSelector = useSelector(
    searchLocationsContainerSelectors.selectedSections,
  ) as IServicesSection[];

  const theme = useTheme();
  const styles = makeStyles();
  const listRef = useRef<FlatList>(null);
  const filteredCategories = selectedSectionSelector
    ? servicesCategories.filter(
        (item) =>
          (!categories && item.section_id === selectedSectionSelector?.id) ||
          (categories &&
            item.section_id ===
              (selectedSectionSelector?.section_id ||
                selectedSectionSelector?.id)),
      )
    : servicesCategories;

  const renderData = categories ? filteredCategories : servicesSections;

  let startIndex = renderData.findIndex(
    (item) => item.id === choosenSection?.id,
  );

  if (startIndex === -1) {
    startIndex = 0;
  }

  const [selectedSection, setSelectedSection] = useState(startIndex);

  function scrollToElement() {
    listRef.current?.scrollToIndex({
      index: startIndex <= 0 ? 0 : startIndex - 1,
      animated: true,
    });
  }

  useEffect(() => {
    const sectionId = renderData.findIndex(
      (item) => item.id === choosenSection?.id,
    );

    listRef.current?.scrollToOffset({
      offset:
        (sectionId !== 0 ? sectionId - 1 : sectionId) *
        (theme.dimensions.width * 0.33),
    });
  }, [choosenSection]);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  function onPress(index: number) {
    setSelectedSection(index);
    onChoose(renderData[index]);
  }

  function onChooseCategory(index: number) {
    setSelectedSection(index);
  }
  function appear() {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }

  if (startIndex === 0 || startIndex)
    return (
      <Animated.FlatList
        onLayout={() => {
          appear();
          const sectionId = renderData.findIndex(
            (item) => item.id === choosenSection?.id,
          );

          listRef.current?.scrollToOffset({
            offset:
              (sectionId !== 0 ? sectionId - 1 : sectionId) *
              (theme.dimensions.width * 0.33),
          });
        }}
        style={{
          opacity: fadeAnim,
          paddingBottom: theme.space.s,
        }}
        initialNumToRender={100}
        ref={listRef}
        snapToStart={false}
        data={renderData}
        horizontal
        renderItem={({ item, index }) => {
          return (
            <ServicesSectionsItemComponent
              key={`${item.id}${index}`}
              icon={icon}
              onPress={() => onPress(index)}
              horizontal
              section={item}
              chosen={
                chooseOne
                  ? selectedSectionSelector.id === item.id
                  : selectedSectionsSelector
                      .map((el) => el.id)
                      .includes(item.id)
              }
            />
          );
        }}
      />
    );
  else return null;
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    flex: 1,
    paddingHorizontal: theme.space.s,
    marginTop: theme.space.m,
  },
  rowContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: theme.space.s,
    resizeMode: 'cover',
    marginRight: theme.space.s,
  },
  locationDataItem: {
    flexDirection: 'row',
    marginBottom: theme.space.s,
  },
}));
export interface ISectionSliderProps {
  choosenSection?: IServicesSection;
  onChoose: (section: IServicesSection) => void;
  categories?: boolean;
  icon?: boolean;
  chooseOne?: boolean;
}
export default SectionSlider;
