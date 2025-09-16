import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  Platform,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import FontAwesome5Brands from 'react-native-vector-icons/FontAwesome5Pro';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from 'screens/AccountScreen/messages';
import { URL } from 'react-native-url-polyfill';
import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import { appleAuth } from '@invertase/react-native-apple-authentication';
import { WebView } from 'react-native-webview';
import { useDispatch, useSelector } from 'react-redux';
import { useAuthHelperSlice } from 'containers/AuthHelper/slice';
import { LoginManager, AccessToken } from 'react-native-fbsdk-next';
import { Modalize } from 'react-native-modalize';

const SocialMediaButtons: React.FC<ISocialMediaButtonsProps> = ({
  action,
  onGoogleSubmit,
  onAppleSubmit,
  onFacebookSubmit,
}) => {
  const modalizeRef = useRef(null);
  const { width, height } = useWindowDimensions();
  const dispatch = useDispatch();
  const theme = useTheme();
  const styles = makeStyles();
  const { actions, selectors } = useAuthHelperSlice();
  const link = useSelector(selectors.facebookLoginLink) as string;
  let user: string | null = null;
  const [credentialStateForUser, updateCredentialStateForUser] = useState<
    string | number
  >(-1);

  useEffect(() => {
    if (!appleAuth.isSupported) return;

    fetchAndUpdateCredentialState(updateCredentialStateForUser).catch((error) =>
      updateCredentialStateForUser(`Error: ${error.code}`),
    );
  }, []);

  useEffect(() => {
    if (!appleAuth.isSupported) return;

    return appleAuth.onCredentialRevoked(async () => {
      console.warn('Credential Revoked');
      fetchAndUpdateCredentialState(updateCredentialStateForUser).catch(
        (error) => updateCredentialStateForUser(`Error: ${error.code}`),
      );
    });
  }, []);

  async function fetchAndUpdateCredentialState(
    updateCredentialStateForUser: any,
  ) {
    if (user === null) {
      updateCredentialStateForUser('N/A');
    } else {
      const credentialState = await appleAuth.getCredentialStateForUser(user);
      if (credentialState === appleAuth.State.AUTHORIZED) {
        updateCredentialStateForUser('AUTHORIZED');
      } else {
        updateCredentialStateForUser(credentialState);
      }
    }
  }

  async function appleSignIn(updateCredentialStateForUser: any) {
    try {
      const appleAuthRequestResponse = await appleAuth.performRequest({
        requestedOperation: appleAuth.Operation.LOGIN,
        requestedScopes: [appleAuth.Scope.EMAIL, appleAuth.Scope.FULL_NAME],
      });

      console.log('appleAuthRequestResponse', appleAuthRequestResponse);

      const {
        user: newUser,
        email,
        nonce,
        identityToken,
        authorizationCode,
        realUserStatus /* etc */,
      } = appleAuthRequestResponse;
      user = newUser;

      fetchAndUpdateCredentialState(updateCredentialStateForUser).catch(
        (error) => updateCredentialStateForUser(`Error: ${error.code}`),
      );

      if (identityToken) {
        // e.g. sign in with Firebase Auth using `nonce` & `identityToken`
        console.log(nonce, identityToken);
        onAppleSubmit({ idToken: authorizationCode });
      } else {
        // no token - failed sign-in?
      }

      if (realUserStatus === appleAuth.UserStatus.LIKELY_REAL) {
        console.log("I'm a real person!");
      }

      console.warn(`Apple Authentication Completed, ${newUser}, ${email}`);
    } catch (error: any) {
      if (error.code === appleAuth.Error.CANCELED) {
        console.warn('User canceled Apple Sign in.');
      } else {
        console.error(error);
      }
    }
  }

  async function facebookLogin() {
    if (Platform.OS === 'android') {
      LoginManager.setLoginBehavior('web_only');
    }
    console.log('login');

    const result = await LoginManager.logInWithPermissions([
      'public_profile',
      // 'opeind',
      // 'email',
    ]);
    console.log(result);
    if (result.isCancelled) {
      return console.log('User cancelled the login process');
    }

    // Once signed in, get the users AccesToken
    const data = await AccessToken.getCurrentAccessToken();

    if (!data) {
      return console.log('Something went wrong obtaining access token');
    }

    onFacebookSubmit({ idToken: data.accessToken });

    // dispatch(actions.getFacebookLoginLink({}));
    // modalizeRef.current && modalizeRef.current.open();
  }

  useEffect(() => {
    GoogleSignin.configure({
      scopes: ['https://www.googleapis.com/auth/userinfo.email'], // what API you want to access on behalf of the user, default is email and profile
      webClientId:
        '298030132448-ou9cfa766vlqcjr6hrvhj841edp4k67e.apps.googleusercontent.com', //"372527644103-j70qbr412kd64b75p9m38cbrdtc9iugm.apps.googleusercontent.com" //'298030132448-0h4mobdpis3dnu5vpiasn86vor165udn.apps.googleusercontent.com' // client ID of type WEB for your server (needed to verify user ID and offline access)

      offlineAccess: true, // if you want to access Google API on behalf of the user FROM YOUR SERVER
    });
    // const subscriber = auth().onAuthStateChanged(onAuthStateChanged);
    // return subscriber; // unsubscribe on unmount
  }, []);

  const googleSignInFunction = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const b = await GoogleSignin.signIn().then((result) => {
        const { serverAuthCode } = result;
        onGoogleSubmit({ idToken: serverAuthCode });
      });
    } catch (error: any) {
      console.log(error);
    }
  };

  return (
    <>
      {/* <Modalize
        modalStyle={{ backgroundColor: theme.colors.background }}
        modalTopOffset={0}
        rootStyle={{ height, width: width }}
        ref={modalizeRef}
        scrollViewProps={{
          contentContainerStyle: { height: '100%', paddingBottom: 100 },
        }}>
        {link && (
          <WebView
            onNavigationStateChange={(state) => {
              const urlParams = new URL(state.url);
              const code = urlParams.searchParams.get('code');
              if (code) onFacebookSubmit({ idToken: code });
            }}
            source={{
              uri: link,
            }}
          />
        )}
      </Modalize> */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <FormattedMessage
          {...(action == 'login'
            ? messages.loginWithSocialMedia
            : messages.signUpWithSocialMedia)}
          style={{ padding: theme.space.s }}
        />
      </View>
      <View
        style={{
          flexDirection: 'column',
          alignItems: 'stretch',
        }}>
        {Platform.OS === 'ios' && (
          <TouchableOpacity
            onPress={() => appleSignIn(updateCredentialStateForUser)}
            style={styles.socialAuthButtonContainer}>
            <FontAwesome5Brands
              name={'apple'}
              color={theme.colors.textColor}
              size={24}
              style={{}}
            />
          </TouchableOpacity>
        )}
        <TouchableOpacity
          onPress={googleSignInFunction}
          style={styles.socialAuthButtonContainer}>
          <FontAwesome5Brands
            name={'google'}
            color={'#DB4437'}
            size={24}
            style={{}}
          />
        </TouchableOpacity>
        {/* <TouchableOpacity
          onPress={facebookLogin}
          style={styles.socialAuthButtonContainer}>
          <FontAwesome5Brands
            name={'facebook'}
            color={'#4267B2'}
            size={30}
            style={{}}
          />
        </TouchableOpacity> */}
      </View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
  socialAuthButtonContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: theme.space.m,
    marginHorizontal: theme.space.m,
    marginTop: theme.space.xs,
    borderColor: '#aeaeae80',
    height: 54,
  },
}));

export interface ISocialMediaButtonsProps {
  action: 'login' | 'signup';
  onGoogleSubmit: ({ idToken }: { idToken: string | null }) => void;
  onAppleSubmit: ({ idToken }: { idToken: string | null }) => void;
  onFacebookSubmit: ({ idToken }: { idToken: string | null }) => void;
}

export default SocialMediaButtons;
