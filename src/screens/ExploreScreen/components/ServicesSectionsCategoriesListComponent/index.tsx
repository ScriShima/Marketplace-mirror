import React, { useEffect, useRef, useState } from 'react';
import { View, TouchableOpacity, FlatList } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import { useServicesContainerSlice } from 'containers/ServicesContainer/slice';
import { useDispatch, useSelector } from 'react-redux';
import {
  IServicesCategoriesList,
  IServicesCategory,
  IServicesSection,
  IServicesSectionsList,
} from 'containers/ServicesContainer/slice/types';
import ServicesSectionsItemComponent from '../ServicesSectionsItemComponent';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from 'screens/ExploreScreen/messages';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useSearchLocationsContainerSlice } from 'containers/SearchLocationsContainer/slice';

const ServicesSectionsCategoriesListComponent: React.FC<
  IServicesSectionsCategoriesListComponentProps
> = ({
  horizontal,
  title,
  noMore,
  icon,
  onPress,
  onChooseSection,
  choosenSection,
}) => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const { actions: navigationProviderActions } = useNavigationProviderSlice();
  const {
    actions: ServicesContainerAcions,
    selectors: ServicesContainerSelectors,
  } = useServicesContainerSlice();
  const { selectors: SearchContainerSelectors } =
    useSearchLocationsContainerSlice();
  const listRef = useRef<FlatList>(null);

  const SelectorCategories = useSelector(
    ServicesContainerSelectors.servicesCategories,
  ) as IServicesCategoriesList;

  const selectedSectionSelector = useSelector(
    SearchContainerSelectors.selectedSection,
  ) as IServicesSection;

  const categories = SelectorCategories;

  const servicesSections = useSelector(
    ServicesContainerSelectors.servicesSections,
  ) as IServicesSectionsList;
  const servicesSectionsObj = servicesSections.map((item) => ({
    id: item.id,
    title: item.title,
  }));

  const servicesSectionsIds = servicesSections.map((item) => item.id);
  const sectionData = SelectorCategories.reduce((acc, item) => {
    const existingItem = acc.findIndex(
      (el) => item.section_id === el.section_id || '',
    );

    const sectionTitle = servicesSectionsObj.find(
      (el) => el.id === item.section_id,
    )?.title;
    if (existingItem === -1) {
      acc.push({
        title: item.title || '',
        data: [item],
        section_id: item.section_id,
        section_title: sectionTitle,
      });
    } else {
      acc[existingItem].data.push(item);
      acc[existingItem].data = acc[existingItem].data;
    }
    return acc;
  }, [] as { title: string; data: IServicesCategory[]; section_id: string }[]).sort(
    (a, b) =>
      servicesSectionsIds.indexOf(a.section_id) -
      servicesSectionsIds.indexOf(b.section_id),
  );

  let startIndex = sectionData.findIndex(
    (item) => item.section_id === choosenSection?.id,
  );

  if (startIndex === -1) {
    startIndex = 0;
  }
  const [index, setIndex] = useState(startIndex);
  const styles = makeStyles();

  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const section = servicesSections.find(
      (item) => item.id === sectionData[index]?.section_id,
    );

    if (!section || !onChooseSection) return;
    onChooseSection(section);
  }, [index]);

  const toggleExpanded = () => {
    setExpanded(!expanded);
  };
  // const data = categories
  //   ? expanded || horizontal
  //     ? categories?.concat(
  //         new Array(4 - (categories.length % 4)).fill({
  //           noShow: true,
  //         }),
  //       )
  //     : [...categories]?.splice(0, 6)
  //   : [];

  useEffect(() => {
    const sectionId = sectionData.findIndex(
      (item) => item.section_id === choosenSection?.id,
    );

    listRef.current?.scrollToOffset({
      offset: sectionId * theme.dimensions.width,
      animated: true,
    });
  }, [choosenSection]);
  if (startIndex === 0 || startIndex) {
    return (
      <>
        <FlatList
          onLayout={() => {
            const sectionId = sectionData.findIndex(
              (item) => item.section_id === choosenSection?.id,
            );

            listRef.current?.scrollToOffset({
              offset: sectionId * theme.dimensions.width,
              animated: true,
            });
          }}
          ref={listRef}
          horizontal={true}
          pagingEnabled
          showsVerticalScrollIndicator={false}
          keyExtractor={(item, index) => item.title + ' ' + index}
          data={sectionData}
          initialNumToRender={1}
          onScrollEndDrag={(e) => {
            setIndex(
              Math.round(
                e.nativeEvent.contentOffset.x / theme.dimensions.width,
              ),
            );
          }}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[{ justifyContent: 'space-between' }]}
          renderItem={({ item: category }) => {
            return (
              <FlatList
                ListHeaderComponent={
                  <FormattedMessage
                    style={{ padding: theme.space.s }}
                    customFontFamily="POPPINS_BOLD">
                    {category.section_title}
                  </FormattedMessage>
                }
                style={{ width: theme.dimensions.width }}
                numColumns={2}
                getItemLayout={(data, index) => ({
                  length: 123,
                  offset: 123 * index,
                  index,
                })}
                initialNumToRender={3}
                data={category.data}
                renderItem={({ item: el }) => (
                  <View
                    style={{
                      width: theme.dimensions.width / 2,
                    }}>
                    <ServicesSectionsItemComponent
                      icon={icon}
                      onPress={() => {
                        onPress && onPress(el);
                      }}
                      horizontal={horizontal}
                      section={el}
                    />
                  </View>
                )}
              />
            );
          }}
        />
        {!noMore && !horizontal && categories.length > 6 && (
          <TouchableOpacity activeOpacity={0.7} onPress={toggleExpanded}>
            <View style={styles.ShowMoreMainView}>
              {expanded ? (
                <FormattedMessage
                  style={styles.showmore}
                  {...messages.seeLess}
                  customFontFamily="POPPINS_MEDIUM"></FormattedMessage>
              ) : (
                <FormattedMessage
                  style={styles.showmore}
                  {...messages.seeAll}
                  customFontFamily="POPPINS_MEDIUM"></FormattedMessage>
              )}
              <Ionicons
                name={expanded ? 'chevron-up' : 'chevron-down'}
                style={styles.showmoreIcon}
                color={theme.colors.textColor}
                size={25}
              />
            </View>
          </TouchableOpacity>
        )}
      </>
    );
  } else return null;
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
  ShowMoreMainView: {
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
export interface IServicesSectionsCategoriesListComponentProps {
  horizontal?: boolean;
  categories?: IServicesCategoriesList;
  title?: string;
  noMore?: boolean;
  onPress?: (section: IServicesCategory | IServicesSection) => void;
  onChooseSection?: (section: IServicesSection) => void;
  icon?: boolean;
  choosenSection?: IServicesSection;
}
export default ServicesSectionsCategoriesListComponent;
