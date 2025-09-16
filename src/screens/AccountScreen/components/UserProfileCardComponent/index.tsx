import React, { useEffect, useState } from 'react';
import {
  View,
  TouchableOpacity,
  Platform,
  ActivityIndicator,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useAuthHelperSlice } from 'containers/AuthHelper/slice';
import { useDispatch, useSelector } from 'react-redux';
import { AuthHelperState, IUser } from 'containers/AuthHelper/slice/types';
import { FormattedMessage } from 'components/FormattedMessage';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import LinearGradient from 'react-native-linear-gradient';
import { launchImageLibrary } from 'react-native-image-picker';
import FormData from 'form-data';
import FastImage from 'react-native-fast-image';
const RNFS = require('react-native-fs');

const UserProfileCardComponent: React.FC<
  IUserProfileCardComponentProps
> = ({}) => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const styles = makeStyles();
  const { actions, selectors } = useAuthHelperSlice();
  const { actions: NavigationProviderActions } = useNavigationProviderSlice();
  const user = useSelector(selectors.user) as IUser;
  const userAvatar = useSelector(selectors.userAvatar) as string;
  const loading = useSelector(selectors.loading) as AuthHelperState['loading'];
  const createFormData = async (photo: any) => {
    const a = await RNFS.readFile(
      Platform.OS === 'ios'
        ? 'file:///' + photo.uri.replace('file://', '')
        : photo.uri,
      'base64',
    );

    return a;
  };
  const handleChoosePhoto = () => {
    launchImageLibrary({ mediaType: 'photo' }, async (response) => {
      if (response && response.assets && response.assets[0]) {
        const usrphoto = response.assets[0];
        dispatch(
          actions.updateMyAvatar({
            avatar_img: await createFormData(usrphoto),
          }),
        );
      }
    });
  };

  return (
    <>
      <LinearGradient
        colors={[theme.colors.background, 'black']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 0 }}>
        <FastImage
          source={require('../../../../assets/profile_small.png')}
          style={{
            paddingVertical: theme.space.xxxl,
            paddingTop: theme.insets.top + theme.space.xxxl,
            justifyContent: 'center',
          }}>
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              padding: theme.space.s,
            }}>
            <TouchableOpacity
              onPress={handleChoosePhoto}
              style={{
                borderRadius: theme.dimensions.width / 4,
                borderWidth: 4,
                borderColor: `white`,
                backgroundColor: `${theme.colors.primary}30`,
              }}>
              {loading.getMyAvatar || loading.updateMyAvatar ? (
                <ActivityIndicator
                  style={{
                    width: theme.dimensions.width / 4,
                    height: theme.dimensions.width / 4,
                    borderRadius: theme.dimensions.width / 4,
                  }}></ActivityIndicator>
              ) : userAvatar ? (
                <FastImage
                  style={{
                    width: theme.dimensions.width / 4,
                    height: theme.dimensions.width / 4,

                    borderRadius: theme.dimensions.width / 4,
                  }}
                  resizeMode={'cover'}
                  source={{ uri: userAvatar }}
                />
              ) : (
                <FormattedMessage
                  style={{
                    fontWeight: 'bold',
                    color: theme.colors.background,
                    fontSize: theme.fontSizes.large,
                    width: theme.dimensions.width / 4,
                    height: theme.dimensions.width / 4,
                    textAlign: 'center',
                    ...Platform.select({
                      ios: {
                        lineHeight: theme.dimensions.width / 4,
                      },
                      android: { textAlignVertical: 'center' },
                    }),
                  }}>
                  {user.name?.charAt(0)}
                  {user.surname?.charAt(0)}
                </FormattedMessage>
              )}
            </TouchableOpacity>
          </View>
          <View
            style={{
              justifyContent: 'center',
              padding: theme.space.s,
              alignItems: 'center',
              backgroundColor: theme.colors.backgroundDarker + 'ee',
              flex: 1,
              alignSelf: 'center',
              borderRadius: theme.space.s,
            }}>
            <FormattedMessage
              style={{
                fontWeight: '700',
                fontSize: theme.fontSizes.medium,
                // paddingBottom: theme.space.xs,
              }}>
              <FormattedMessage style={{ color: theme.colors.secondary }}>
                {user.name?.trim()}
              </FormattedMessage>{' '}
              <FormattedMessage style={{ color: theme.colors.secondary }}>
                {user.surname?.trim()}
              </FormattedMessage>
            </FormattedMessage>
            {/* <FormattedMessage
              numberOfLines={1}
              style={{
                color: theme.colors.secondary,
              }}>
              {user.email}
            </FormattedMessage> */}
          </View>
        </FastImage>
      </LinearGradient>
    </>
  );
};
const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export interface IUserProfileCardComponentProps {}
export default UserProfileCardComponent;
