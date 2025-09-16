import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';

const CoursesScreen: React.FC<ICoursesScreenProps> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  return (
    <>
      <View>
        <Text>CoursesScreen</Text>
      </View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export interface ICoursesScreenProps {}
export default CoursesScreen;
