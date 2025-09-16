import React, { useState } from 'react';
import { View, Image, Pressable, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { FormattedMessage } from 'components/FormattedMessage';
import { ITreeSection } from 'containers/ServicesContainer/slice/types';
const ServicesRealSectionComponent: React.FC<
  IServicesRealSectionComponentProps
> = ({ section, style, onPress }) => {
  const theme = useTheme();
  const styles = makeStyles();

  return (
    <>
      <TouchableOpacity
        style={{
          ...style.card,
          ...styles.card,
        }}
        onPress={onPress}>
        <View style={{ padding: 10 }}>
          {/* <SvgUri
            width={50}
            height={50}
            uri={`${ICONS_BASE_URL}${section?.icon_url}`}
            style={{ marginHorizontal: 10 }}
          /> */}
        </View>
        <FormattedMessage
          style={{
            ...style.font,
            ...styles.innerText,
          }}>
          {section.title}
        </FormattedMessage>
      </TouchableOpacity>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  card: {
    width: 90,
    backgroundColor: theme.colors.background,
    borderRadius: theme.space.xxs,
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerText: {
    fontWeight: '700',
  },
}));
export interface IServicesRealSectionComponentProps {
  section: ITreeSection;
  style: any;
  onPress: () => void;
}
export default ServicesRealSectionComponent;
