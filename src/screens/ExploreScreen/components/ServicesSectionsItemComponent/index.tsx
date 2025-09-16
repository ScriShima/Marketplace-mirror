import React, { useEffect, useState } from 'react';
import { View, TouchableOpacity, useWindowDimensions } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import {
  IServicesCategory,
  IServicesSection,
} from 'containers/ServicesContainer/slice/types';
import { FormattedMessage } from 'components/FormattedMessage';
import { useDispatch } from 'react-redux';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { SCREENS } from 'navigators/constants';
import { useSearchLocationsContainerSlice } from 'containers/SearchLocationsContainer/slice';
import { BASE_URL, ICONS_BASE_URL } from 'utils';
import { SvgUri } from 'react-native-svg';
import FastImage from 'react-native-fast-image';
import CringeImageComponent from './CringeImageComponent';

const ServicesSectionsItemComponent: React.FC<
  IServicesSectionsItemComponentProps
> = ({ section, horizontal, icon, onPress, chosen, big }) => {
  const [isPng, setIsPng] = useState(true);

  let link = section.icon_url;

  function checkLink(str: string | null) {
    let localStr = str;
    if (!str) {
      link = '';
      localStr = '';
      return localStr;
    }
    if (str.includes('svg')) setIsPng(false);
    if (str[0] === '/') {
      localStr = `${BASE_URL}${localStr}`;
    }

    return localStr;
  }

  useEffect(() => {
    checkLink(section.icon_url);
  }, []);

  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const { actions: navigationProviderActions } = useNavigationProviderSlice();
  const { actions: searchLocationsContainerActions } =
    useSearchLocationsContainerSlice();

  const { width } = useWindowDimensions();

  return (
    <View
      style={[
        {
          ...theme.defaultShadow,
          flex: 1,
          margin: theme.space.s,
        },
        big && {
          overflow: 'hidden',

          borderRadius: theme.space.l,
          shadowColor: 'transparent',
          elevation: 0,
          shadowOffset: { height: 0, width: 0 },
          shadowOpacity: 0,
          shadowRadius: 0,
        },
      ]}>
      {section.noShow ? null : (
        <TouchableOpacity
          style={[
            styles.container,
            horizontal && {
              height: big ? 250 : 130,
              width: width / 3 - theme.space.s * 2,
              backgroundColor: theme.colors.background,
              justifyContent: 'space-between',
            },
            big && {
              shadowColor: 'transparent',
              elevation: 0,
              shadowOffset: { height: 0, width: 0 },
              shadowOpacity: 0,
              shadowRadius: 0,
            },
          ]}
          onPress={() => {
            if (onPress) onPress();
            else {
              dispatch(
                searchLocationsContainerActions.setSelectedServicesSection({
                  selectedSection: section,
                  refresh: true,
                }),
              );
              dispatch(
                navigationProviderActions.navigate({
                  screen: SCREENS.SECTION_CATEGORIES_SCREEN as never,
                  params: { choosenSection: section, icon },
                }),
              );
              if (icon) {
                dispatch(
                  searchLocationsContainerActions.setOnlyOffers({
                    onlyOffers: true,
                  }),
                );
              }
            }
          }}>
          <CringeImageComponent
            icon={icon}
            chosen={chosen}
            title={section.title}
            description={section.m_description}
            image_url={section.image_url}
            icon_url={section.icon_url}
            big={big}
            bgcolor={section.bgcolor}></CringeImageComponent>
        </TouchableOpacity>
      )}
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    justifyContent: 'center',
    borderRadius: theme.space.s,
    overflow: 'hidden',
  },
  backgroundImage: {
    justifyContent: 'flex-end',
    flex: 1,
    borderRadius: theme.space.s,
    minHeight: 75,
  },
  cardDetailsContainer: {
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
}));

export interface IServicesSectionsItemComponentProps {
  section: IServicesSection | IServicesCategory;
  horizontal?: boolean;
  onPress?: () => void;
  chosen?: boolean;
  icon?: boolean;
  big?: boolean;
}
export default ServicesSectionsItemComponent;
