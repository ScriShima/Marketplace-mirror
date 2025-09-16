import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  SectionList,
  ActivityIndicator,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useDispatch, useSelector } from 'react-redux';
import { useServicesContainerSlice } from 'containers/ServicesContainer/slice';
import {
  IService,
  IServicesContainerStateLoading,
  IServicesList,
  IServicesSectionsList,
  IServicesWithCategories,
  IServicesWithCategoriesList,
  ITreeCategory,
  ITreeSection,
  ITreeSectionList,
} from 'containers/ServicesContainer/slice/types';
import ServiceComponent from '../../ServiceComponent';
import ServicesCategoryComponent from '../../ServicesCategoryComponent';
import { useCurrentBookingSlice } from 'containers/CurrentBooking/slice';
import JSONTree from 'react-native-json-tree';
import ServicesSectionComponent from '../ServicesSectionComponent';
import { FormattedMessage } from 'components/FormattedMessage';
import ServicesRealSectionComponent from '../ServicesRealSectionComponent';
import ServicesSectionsItemComponent from 'screens/ExploreScreen/components/ServicesSectionsItemComponent';
import ServiceModalComponent from '../ServiceListModal';
const ServiceListComponent: React.FC<IServiceListComponentProps> = ({
  header,
}: {
  header?: any;
}) => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const styles = makeStyles();
  const [page, setPage] = useState(0);
  const { selectors: ServicesContainerSelectors } = useServicesContainerSlice();
  const { actions: currentBookingActions, selectors: currentBookingSelectors } =
    useCurrentBookingSlice();

  const servicesTree = useSelector(
    ServicesContainerSelectors.servicesTree,
  ) as ITreeSectionList;
  const loading = useSelector(
    ServicesContainerSelectors.loading,
  ) as IServicesContainerStateLoading;
  const servicesSections = useSelector(
    ServicesContainerSelectors.servicesSections,
  ) as IServicesSectionsList;
  const [selectedId, setSelectedId] = useState<any>('0');

  const isLoading = Object.values(loading).some((item) => item);
  const { actions: servicesContainerActions } = useServicesContainerSlice();

  const uniqueIds = [];

  const sectionMap = [
    ...new Map(
      servicesTree
        .filter((category) =>
          selectedId == '0'
            ? true
            : `${category.section_id}` === `${selectedId}`,
        )
        .map((category) => {
          return {
            data: category.services.filter((element) => {
              const isDuplicate = uniqueIds.includes(element.id);

              if (!isDuplicate) {
                uniqueIds.push(element.id);

                return true;
              }

              return false;
            }),
            title: category.title,
            id: category.id,
            dataShown: category.dataShown,
          };
        })
        .filter((item) => item.data.length)
        .map((obj) => [obj.title, obj]),
    ).values(),
  ];

  useEffect(() => {
    if (loading.servicesTree === false) {
      const sectionData = [...sectionMap]
        .map((item) => ({ id: item.id, length: item.data.length }))
        .filter((item) => item.length >= 3 || item.length === 1)
        .map((item) => item.id);
      dispatch(
        servicesContainerActions.setServicecategoryShown({
          id: sectionData,
        }),
      );
    }
  }, [loading.servicesTree]);

  const exisitingSections = useMemo(() => {
    return (
      (loading.servicesTree === false &&
        servicesSections.filter((section) => {
          const sectionExist = servicesTree.find(
            (category) => `${category.section_id}` === `${section.id}`,
          );
          return sectionExist;
        })) ||
      []
    );
  }, [loading.servicesTree]);

  const sections = useMemo(
    () => [
      !!header && header,
      {
        title: 'ServicesSectionsList',
        data: [
          {
            key: 'servicesSectionsList',
            component: loading.servicesTree ? null : (
              <View style={{ backgroundColor: '#aeaeae20' }}>
                <FlatList
                  showsHorizontalScrollIndicator={false}
                  horizontal
                  data={[
                    {
                      id: '0',
                      title: 'ALL',
                      abbreviation: '',
                      bgcolor: '',
                      text_color: '',
                      db_bgcolor: '',
                      db_text_color: '',
                      display_order: '',
                      online_booking: '',
                      is_deleted: '',
                      is_active: '',
                      m_img: '',
                      m_description: '',
                      enable_service_section_whitelist: '',
                    },
                    ...(exisitingSections || []),
                  ]}
                  renderItem={({ item, index }) => {
                    return (
                      <View
                        style={{
                          // backgroundColor: '#f9f9f9',
                          height: 140,
                          justifyContent: 'center',
                          padding: 4,
                        }}>
                        <ServicesSectionComponent
                          section={item}
                          key={index}
                          style={
                            selectedId && selectedId !== item.id
                              ? {
                                  card: { height: 110 },
                                  font: { color: theme.colors.secondary },
                                }
                              : {
                                  card: {
                                    height: 120,
                                    ...theme.defaultShadow,
                                  },
                                  font: { color: theme.colors.primary },
                                }
                          }
                          onPress={() => setSelectedId(item.id)}
                        />
                      </View>
                    );
                  }}
                />
              </View>
            ),
          },
        ],
      },
      ...(!isLoading
        ? [...sectionMap]
        : [
            {
              title: 'Loader',
              data: [
                {
                  key: 'Loader',
                  component: (
                    <ActivityIndicator size={'large'}></ActivityIndicator>
                  ),
                },
              ],
            },
          ]),
    ],
    [isLoading, exisitingSections.length, sectionMap],
  );

  const renderItem = useCallback(
    ({
      item: service,
      section: { title: sectionTitle, dataShown, data, ...other },
      index,
    }) => {
      if (service.key) return service.component;
      if (!dataShown) return null;

      return (
        <ServiceComponent
          key={`${index}`}
          last={index == data.length - 1}
          service={service}
          onAddService={(service) => {
            dispatch(
              currentBookingActions.addService({
                service: service as IService,
              }),
            );
          }}
          onRemoveService={(service) => {
            dispatch(
              currentBookingActions.deleteService({
                service: service as IService,
              }),
            );
          }}
        />
      );
    },
    [],
  );

  function onEndReached() {
    const newPage = page + 1;

    setPage(newPage);
  }
  const limitedSections = sections.slice(0, 10);
  const [isOpen, setIsOpen] = useState(false);
  const handleToggleOpen = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <View style={{ backgroundColor: theme.colors.background }}>
        {/* {filtredServiTreeSection && ( */}
        <SectionList
          initialNumToRender={10}
          updateCellsBatchingPeriod={10}
          removeClippedSubviews={true}
          stickySectionHeadersEnabled={false}
          sections={sections}
          contentContainerStyle={{
            paddingBottom: 50,
          }}
          onEndReached={onEndReached}
          keyExtractor={(item, index) => item.id || '' + index}
          renderItem={renderItem}
          renderSectionHeader={({ section }) => {
            if (!section.data[0].key)
              return (
                <>
                  <ServicesCategoryComponent section={section} />
                </>
              );

            return null;
          }}
        />
      </View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export interface IServiceListComponentProps {}
export default ServiceListComponent;

{
  /* {console.log(isOpen, 'ISOPEN')}
          {isOpen && (
            <ServiceModalComponent
              service={service}
              last={index == data.length - 1}
              onAddService={(service) => {
                dispatch(
                  currentBookingActions.addService({
                    service: service as IService,
                  }),
                );
              }}
              onRemoveService={(service) => {
                dispatch(
                  currentBookingActions.deleteService({
                    service: service as IService,
                  }),
                );
              }}
            />
          )}
        </> */
}
