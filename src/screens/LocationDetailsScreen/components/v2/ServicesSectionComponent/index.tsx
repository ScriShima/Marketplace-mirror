import React, { useEffect, useState } from 'react';
import { View, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { FormattedMessage } from 'components/FormattedMessage';
import { BASE_URL, ICONS_BASE_URL } from 'utils';
import { SvgUri } from 'react-native-svg';
import { IServicesSection } from 'containers/ServicesContainer/slice/types';
import Feather from 'react-native-vector-icons/Feather';
import FastImage from 'react-native-fast-image';
const ServicesSectionComponent: React.FC<IServicesSectionComponentProps> = ({
  section,
  style,
  onPress,
}) => {
  const theme = useTheme();
  const styles = makeStyles();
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
  }, [section.icon_url]);
  return (
    <>
      <TouchableOpacity
        style={{
          ...style.card,
          ...styles.card,
          backgroundColor: '#' + section.bgcolor,
        }}
        onPress={onPress}>
        <View style={{ padding: 10 }}>
          {section.id == '0' ? (
            <View
              style={{
                width: 50,
                height: 50,
                justifyContent: 'center',
                // alighItems: 'center',
              }}>
              <Feather name="list" size={35} color={theme.colors.textColor} />
            </View>
          ) : (
            <View>
              {link && isPng ? (
                <FastImage
                  style={{
                    height: 55,
                    width: 60,
                  }}
                  source={{
                    uri: link[0] === '/' ? `${ICONS_BASE_URL}${link}` : link,
                  }}
                />
              ) : (
                link &&
                link.includes('svg') && (
                  <SvgUri
                    height={55}
                    width={60}
                    uri={`${ICONS_BASE_URL}${link}`}
                  />
                )
              )}
            </View>
          )}
        </View>
        <FormattedMessage
          numberOfLines={2}
          style={[
            {
              ...style.font,
              ...styles.innerText,
            },
            section.id !== '0' && { color: '#fff' },
          ]}>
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
    fontWeight: '600',
    padding: theme.space.xxs,
    lineHeight: theme.fontSizes.medium,
  },
}));
export interface IServicesSectionComponentProps {
  section: IServicesSection;
  style: any;
  onPress: () => void;
}
export default React.memo(ServicesSectionComponent);
