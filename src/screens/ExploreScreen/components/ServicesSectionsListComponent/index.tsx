import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import { useServicesContainerSlice } from 'containers/ServicesContainer/slice';
import { useDispatch, useSelector } from 'react-redux';
import { IServicesSectionsList } from 'containers/ServicesContainer/slice/types';
import ServicesSectionsItemComponent from '../ServicesSectionsItemComponent';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from 'screens/ExploreScreen/messages';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import Ionicons from 'react-native-vector-icons/Ionicons';

const ServicesSectionsListComponent: React.FC<
  IServicesSectionsListComponentProps
> = ({ horizontal, icon, numColumns }) => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const { actions: navigationProviderActions } = useNavigationProviderSlice();

  const styles = makeStyles();
  const {
    actions: ServicesContainerAcions,
    selectors: ServicesContainerSelectors,
  } = useServicesContainerSlice();

  const servicesSections = useSelector(
    ServicesContainerSelectors.servicesSections,
  ) as IServicesSectionsList;

  const [expanded, setExpanded] = useState(false);

  const toggleExpanded = () => {
    setExpanded(!expanded);
  };
  const data = horizontal
    ? servicesSections
    : servicesSections
    ? expanded
      ? servicesSections?.concat(
          new Array(4 - (servicesSections.length % 4)).fill({
            noShow: true,
          }),
        )
      : [...servicesSections]?.splice(0, 6)
    : [];

  return (
    <>
      <View style={{ marginBottom: theme.space.s }}>
        <FormattedMessage
          style={{ padding: theme.space.s }}
          {...messages.popularNearYou}
          customFontFamily="POPPINS_BOLD"
        />

        <FlatList
          scrollEnabled={horizontal}
          horizontal={horizontal}
          showsVerticalScrollIndicator={false}
          numColumns={horizontal ? undefined : numColumns || 3}
          keyExtractor={(item) => item.id + ''}
          data={data}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[{ justifyContent: 'space-between' }]}
          renderItem={({ item: section }) => {
            return (
              <ServicesSectionsItemComponent
                big={numColumns === 1}
                icon={icon}
                horizontal={horizontal}
                section={section}
              />
            );
          }}
        />
        {!horizontal && (
          <TouchableOpacity activeOpacity={0.7} onPress={toggleExpanded}>
            <View style={styles.ShowMoreMainView}>
              {expanded ? (
                <FormattedMessage
                  style={styles.showmore}
                  {...messages.close}
                  customFontFamily="POPPINS_MEDIUM"></FormattedMessage>
              ) : (
                <FormattedMessage
                  style={styles.showmore}
                  {...messages.open}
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
      </View>
    </>
  );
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
export interface IServicesSectionsListComponentProps {
  horizontal?: boolean;
  icon?: boolean;
  numColumns?: number;
}
export default ServicesSectionsListComponent;
