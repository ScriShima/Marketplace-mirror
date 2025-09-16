import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { ILocation } from 'containers/LocationsContainer/slice/types';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from 'screens/LocationDetailsScreen/messages';
import Feather from 'react-native-vector-icons/Feather';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { format } from 'date-fns/esm';
import Ionicons from 'react-native-vector-icons/Ionicons';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import { boolean } from 'yup';
import { translate } from 'i18n';
import { IStaff } from 'containers/StaffListContainer/slice/types';
import HorizontalStaffComponent from 'screens/StaffSelectScreen/components/HorizontalStaffComponent';

const StaffAbout: React.FC<IAboutComponentProps> = ({ staffList }) => {
  const theme = useTheme();

  return (
    <>
      {Number(staffList[0]?.id) <= 0 ? (
        <View style={{ paddingVertical: theme.space.m }}>
          <FormattedMessage
            style={{
              fontWeight: '700',
              textAlign: 'center',
            }}
            {...messages.noStaff}></FormattedMessage>
        </View>
      ) : (
        staffList
          .filter((staff) => {
            if (staff.user_type === 'receptionist' || staff.state !== 'active')
              return false;
            return true;
          })
          .map((staff) => {
            return (
              <HorizontalStaffComponent
                disabled
                onPress={(staff) => {}}
                staff={staff}
                last={false}></HorizontalStaffComponent>
            );
          })
      )}
    </>
  );
};

export interface IAboutComponentProps {
  staffList: IStaff[];
}
export default StaffAbout;
