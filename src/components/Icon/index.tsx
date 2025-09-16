import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const Icon: React.FC<IIconProps> = ({ family, name, color, size }) => {
  const theme = useTheme();
  const styles = makeStyles();

  switch (family) {
    case 'Feather':
      return <Feather name={name} color={color} size={size} />;
    case 'FontAwesome':
      return <FontAwesome name={name} color={color} size={size} />;
    case 'Ionicons':
      return <Ionicons name={name} color={color} size={size} />;
    case 'AntDesign':
      return <AntDesign name={name} color={color} size={size} />;
    case 'MaterialCommunityIcons':
      return <MaterialCommunityIcons name={name} color={color} size={size} />;
  }
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export type IIconFamily =
  | 'Feather'
  | 'FontAwesome'
  | 'Ionicons'
  | 'AntDesign'
  | 'MaterialCommunityIcons';
export interface IIconProps {
  family: IIconFamily;
  name: string;
  color: string;
  size: number;
}
export default Icon;
