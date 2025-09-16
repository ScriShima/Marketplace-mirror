import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';

const StaffListComponent: React.FC<IStaffListComponentProps> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  return (
    <>
      <View>
        <Text>StaffListComponent</Text>
      </View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export interface IStaffListComponentProps {}
export default StaffListComponent;
