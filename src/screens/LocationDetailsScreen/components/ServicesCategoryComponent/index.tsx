import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import { FormattedMessage } from 'components/FormattedMessage';
import {
  IServicesList,
  IServicesWithCategories,
} from 'containers/ServicesContainer/slice/types';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useServicesContainerSlice } from 'containers/ServicesContainer/slice';
import { useDispatch } from 'react-redux';
import { navigateAction } from 'providers/NavigationProvider/slice/saga';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { SCREENS } from 'navigators/constants';

const ServicesCategoryComponent: React.FC<IServicesCategoryComponentProps> = ({
  section,
  onPress,
}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();

  const { actions: servicesContainerActions } = useServicesContainerSlice();
  const { actions: navigationActions } = useNavigationProviderSlice();
  if (!section) return null;
  return (
    <>
      <TouchableOpacity
        style={[
          styles.container,
          section.dataShown ? styles.borderdataShown : styles.borderdataHidden,
        ]}
        onPress={() => {
          section.title &&
            dispatch(
              servicesContainerActions.setServicecategoryShown({
                id: section.id,
              }),
            );
          if (onPress) onPress();
          // dispatch(
          //   navigationActions.navigate({
          //     screen: SCREENS.MODAL_COMPONENT_SCREEN as never,
          //   }),
          // );
        }}>
        <FormattedMessage style={{ fontWeight: 'bold', flex: 1 }}>
          {section.title}
        </FormattedMessage>
        <Ionicons
          color={theme.colors.textColor}
          name={section.dataShown ? 'chevron-down' : 'chevron-forward'}
          size={25}
        />
      </TouchableOpacity>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',

    backgroundColor: theme.colors.background,
    paddingVertical: theme.space.xs,
    paddingHorizontal: theme.space.s,
    marginHorizontal: theme.space.s,
    marginTop: theme.space.s,
    borderColor: '#aeaeae80',
    borderWidth: 1,
  },
  borderdataShown: {
    borderTopLeftRadius: theme.space.xs,
    borderTopRightRadius: theme.space.xs,
  },
  borderdataHidden: {
    borderRadius: theme.space.xs,
  },
}));
export interface IServicesCategoryComponentProps {
  section: {
    data: IServicesList;
    title?: string;
    dataShown?: boolean;
    id?: string;
  };
  onPress?: () => void;
  // setIsOpen? : boolean;
}
export default React.memo(ServicesCategoryComponent);
