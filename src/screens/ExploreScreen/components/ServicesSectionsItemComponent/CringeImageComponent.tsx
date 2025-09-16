import { View } from 'react-native';
import React, { useEffect, useState } from 'react';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { FormattedMessage } from 'components/FormattedMessage';
import { BASE_URL, ICONS_BASE_URL } from 'utils';
import FastImage from 'react-native-fast-image';
import { SvgUri } from 'react-native-svg';

const CringeImageComponent = ({
  icon,
  chosen,
  title,
  description,
  image_url,
  icon_url,
  big,
  bgcolor,
}: ICringeImageComponentProps) => {
  const theme = useTheme();
  const styles = makeStyles();
  const [isPng, setIsPng] = useState(true);

  let link = icon_url;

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
    checkLink(icon_url);
  }, []);
  return (
    <>
      {!icon ? (
        <View
          style={{
            borderWidth: chosen ? 3 : 0,
            padding: chosen ? 0 : theme.space.xxs,
            borderColor: '#f1c40f',
            borderRadius: theme.space.m,
            flex: 1,
            overflow: 'hidden',
          }}>
          {!!image_url && (
            <FastImage
              source={{ uri: checkLink(image_url) }}
              resizeMode={FastImage.resizeMode.cover}
              style={[
                styles.backgroundImage,
                big && { minHeight: 150 },
              ]}></FastImage>
          )}
          <View
            style={[
              styles.cardDetailsContainer,
              big && { alignItems: 'flex-start' },
            ]}>
            <FormattedMessage
              numberOfLines={2}
              style={[
                {
                  textAlign: big ? 'left' : 'center',
                  textAlignVertical: 'center',
                  fontWeight: '500',
                  minHeight: 40,
                },
                big && { fontSize: theme.fontSizes.medium },
              ]}>
              {title}
            </FormattedMessage>
            {big && description && (
              <FormattedMessage
                style={{
                  textAlignVertical: 'center',
                }}>
                {description}
              </FormattedMessage>
            )}
          </View>
        </View>
      ) : (
        <View
          style={{
            flex: 1,
            backgroundColor: '#' + bgcolor || '#f1c40f',
            borderWidth: chosen ? 3 : 0,
            borderRadius: theme.space.xs,
            padding: chosen ? 0 : theme.space.xxs,
            borderColor: '#f1c40f',
          }}>
          <View style={{ padding: 7, flex: 1 }}>
            <View style={{ minHeight: 75 }}>
              {link && isPng ? (
                <FastImage
                  style={{
                    width: '100%',
                    flex: 1,
                    resizeMode: 'contain',
                  }}
                  source={{
                    uri: link[0] === '/' ? `${ICONS_BASE_URL}${link}` : link,
                  }}
                />
              ) : (
                link &&
                link.includes('svg') && (
                  <SvgUri
                    height={75}
                    width={'100%'}
                    uri={`${ICONS_BASE_URL}${link}`}
                  />
                )
              )}
            </View>
          </View>
          <FormattedMessage
            customFontFamily="POPPINS_MEDIUM"
            numberOfLines={2}
            style={{
              color: '#fff',
              minHeight: 50,
              width: '100%',
              paddingHorizontal: theme.space.xs,
              paddingTop: theme.space.xs,
              textAlign: big ? 'left' : 'center',
              textAlignVertical: 'center',

              fontSize: theme.fontSizes.small,
            }}>
            {title}
          </FormattedMessage>
        </View>
      )}
    </>
  );
};

export interface ICringeImageComponentProps {
  chosen?: boolean;
  icon?: boolean;
  big?: boolean;
  title: string | null;
  description: string | null;
  image_url: string | null;
  icon_url: string | null;
  bgcolor?: string | null;
}

export default CringeImageComponent;

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    justifyContent: 'center',
    borderRadius: theme.space.xs,
    overflow: 'hidden',
  },
  backgroundImage: {
    justifyContent: 'flex-end',
    flex: 1,
    borderTopRightRadius: theme.space.s,
    borderTopLeftRadius: theme.space.s,

    minHeight: 75,
  },
  cardDetailsContainer: {
    backgroundColor: theme.colors.backgroundDarker,
    borderBottomRightRadius: theme.space.s,
    borderBottomLeftRadius: theme.space.s,
    justifyContent: 'center',
    alignItems: 'center',
  },
}));
