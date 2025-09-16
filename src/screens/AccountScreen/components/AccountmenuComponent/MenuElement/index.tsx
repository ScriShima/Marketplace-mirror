import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useDispatch, useSelector } from 'react-redux';
import { useAuthHelperSlice } from 'containers/AuthHelper/slice';
import { IUser } from 'containers/AuthHelper/slice/types';
import Icon, { IIconFamily } from 'components/Icon';
import { FormattedMessage } from 'components/FormattedMessage';
import Ionicons from 'react-native-vector-icons/Ionicons';

const MenuElement: React.FC<IMenuElementProps> = ({ item }) => {
  const theme = useTheme();
  return (
    <>
      <TouchableOpacity
        onPress={item.action}
        key={item.key}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          borderBottomColor: `#aeaeae80`,
          borderBottomWidth: 1,
          // marginLeft: theme.space.s,
          padding: theme.space.l,
        }}>
        <Icon
          family={item.iconFamily}
          name={item.iconName}
          color={theme.colors.primary || ''}
          size={22}
        />
        <FormattedMessage
          customFontFamily="POPPINS_MEDIUM"
          style={{ paddingLeft: theme.space.s, flex: 1 }}>
          {item.title}
        </FormattedMessage>
        <Ionicons
          name="chevron-forward"
          color={theme.colors.primary}
          size={25}
        />
      </TouchableOpacity>
    </>
  );
};

export interface IMenuElementProps {
  item: {
    key: string;
    iconName: string;
    iconFamily: IIconFamily;
    title: string;
    action: () => void;
  };
}
export default MenuElement;
