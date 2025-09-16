import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { FormattedMessage } from 'components/FormattedMessage';
import { translate } from 'i18n';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';

const DropDown = ({
  data,
  onSetValue,
  selectedValue,
}: {
  data: any[];
  onSetValue: (key: string | null) => void;
  selectedValue: string | null;
}) => {
  const theme = useTheme();
  const styles = makeStyles();

  return (
    <Picker
      style={styles.container}
      selectedValue={selectedValue}
      onValueChange={(itemValue, itemIndex) => onSetValue(itemValue)}>
      {data.map((val) => {
        return (
          <Picker.Item
            color={theme.colors.textColor}
            style={styles.item}
            label={translate(val.label.scope, val.label.options)}
            value={val?.key}
          />
        );
      })}
    </Picker>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    width: '100%',
    borderRadius: 4,
    overflow: 'hidden',
    marginVertical: theme.space.s,
  },
  item: {},
}));

export default DropDown;
