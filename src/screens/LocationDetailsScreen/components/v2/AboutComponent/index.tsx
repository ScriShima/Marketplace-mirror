import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Platform, Linking } from 'react-native';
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

const AboutComponent: React.FC<IAboutComponentProps> = ({ location }) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dates = new Array(
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
  );
  const openTimeParts = location?.open_time
    ? location?.open_time?.split(':')
    : [];
  const openTime =
    openTimeParts.length > 0
      ? new Date(
          new Date(
            new Date(new Date().setHours(Number(openTimeParts[0]))).setMinutes(
              Number(openTimeParts[1]),
            ),
          ).setSeconds(Number(openTimeParts[2])),
        )
      : new Date();

  const closeTimeParts = location?.close_time
    ? location?.close_time?.split(':')
    : [];
  const closeTime =
    openTimeParts.length > 0
      ? new Date(
          new Date(
            new Date(new Date().setHours(Number(closeTimeParts[0]))).setMinutes(
              Number(closeTimeParts[1]),
            ),
          ).setSeconds(Number(closeTimeParts[2])),
        )
      : new Date();

  const [expanded, setexpanded] = useState<boolean>(false);

  function goToExternalMap() {
    const lat = location.latitude;
    const lng = location.longitude;
    const scheme = Platform.select({
      ios: 'maps:0,0?q=',
      android: 'geo:0,0?q=',
    });
    const latLng = `${lat},${lng}`;
    const label = location.address;
    const url = Platform.select({
      ios: `${scheme}${label}@${latLng}`,
      android: `${scheme}${latLng}(${label})`,
    });

    if (url) Linking.openURL(url);
  }
  return (
    <>
      <View>
        <View
          style={{
            borderBottomWidth: 0.5,
            borderColor: theme.colors.grayColor,
            padding: theme.space.s,
            justifyContent: 'center',
          }}>
          <FormattedMessage
            style={{ fontWeight: 'bold', paddingBottom: theme.space.xs }}
            {...messages.aboutUs}
          />
          <FormattedMessage
            style={{
              color: theme.colors.grayColor,
              lineHeight: theme.space.l,
            }}>
            {location.description}
          </FormattedMessage>
        </View>
        <TouchableOpacity
          onPress={goToExternalMap}
          style={{
            flexDirection: 'row',
            borderBottomWidth: 0.5,
            borderColor: theme.colors.grayColor,
            justifyContent: 'center',
            alignItems: 'center',
            padding: theme.space.s,
            paddingVertical: theme.space.l,
          }}>
          <Feather name="map-pin" color={theme.colors.attention} size={25} />
          <FormattedMessage
            style={{
              flex: 1,
              paddingHorizontal: theme.space.s,
              fontWeight: 'bold',
            }}>
            {location.address}
          </FormattedMessage>
        </TouchableOpacity>
        {location.open_time && location.close_time && (
          <TouchableOpacity
            onPress={() => setexpanded(!expanded)}
            style={{
              // flexDirection: 'row',
              borderBottomWidth: 0.5,
              borderColor: theme.colors.grayColor,
              justifyContent: 'center',
              // alignItems: 'center',
              padding: theme.space.s,
              paddingVertical: theme.space.l,
            }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <MaterialIcons
                name="access-time"
                color={theme.colors.attention}
                size={25}
              />
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingHorizontal: theme.space.s,
                }}>
                <FormattedMessage
                  style={{
                    fontWeight: 'bold',
                    color:
                      Date.now() > openTime?.getTime() &&
                      Date.now() < closeTime?.getTime()
                        ? 'green'
                        : 'red',
                  }}>
                  {Date.now() > openTime?.getTime() &&
                  Date.now() < closeTime?.getTime()
                    ? translate(messages.open.scope, messages.open.options)
                    : translate(messages.closed.scope, messages.closed.options)}
                </FormattedMessage>
                {Date.now() > openTime?.getTime() &&
                Date.now() < closeTime?.getTime() ? (
                  <FormattedMessage
                    style={{
                      paddingHorizontal: theme.space.s,
                      fontWeight: 'bold',
                    }}>
                    {translate(
                      messages.closesAt.scope,
                      messages.closesAt.options,
                    )}{' '}
                    {format(closeTime, 'hh:mm aa')}
                  </FormattedMessage>
                ) : (
                  <FormattedMessage
                    style={{
                      paddingHorizontal: theme.space.s,
                      fontWeight: 'bold',
                    }}>
                    {translate(
                      messages.opensAt.scope,
                      messages.opensAt.options,
                    )}{' '}
                    {format(openTime, 'hh:mm aa')}
                  </FormattedMessage>
                )}
              </View>
              <Ionicons
                name={expanded ? 'chevron-up' : 'chevron-down'}
                color={theme.colors.textColor}
                size={25}
              />
            </View>
            {expanded && (
              <View
                style={{
                  paddingHorizontal: theme.space.l,
                  paddingTop: theme.space.s,
                }}>
                {dates.map((d) => (
                  <View
                    style={{
                      flexDirection: 'row',
                      paddingVertical: theme.space.xs,
                    }}>
                    <FormattedMessage style={{ flex: 1, fontWeight: '500' }}>
                      {d}
                    </FormattedMessage>
                    <FormattedMessage
                      style={{
                        flex: 1,
                        paddingHorizontal: theme.space.s,
                        fontWeight: '500',
                      }}>
                      {format(openTime, 'hh:mm aa')}
                      {' - '}
                      {format(closeTime, 'hh:mm aa')}
                    </FormattedMessage>
                  </View>
                ))}
              </View>
            )}
          </TouchableOpacity>
        )}
        {/* <View
          style={{
            flexDirection: 'row',
            borderBottomWidth: 0.5,
            borderColor: theme.colors.grayColor,
            justifyContent: 'center',
            alignItems: 'center',
            padding: theme.space.s,
            paddingVertical: theme.space.l,
          }}>
          <SimpleLineIcons
            name="phone"
            color={theme.colors.primary}
            size={25}
          />
          <FormattedMessage
            style={{
              flex: 1,
              paddingHorizontal: theme.space.s,
              fontWeight: 'bold',
            }}>
            {location.phone}
          </FormattedMessage>
        </View> */}
      </View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export interface IAboutComponentProps {
  location: ILocation;
}
export default AboutComponent;
