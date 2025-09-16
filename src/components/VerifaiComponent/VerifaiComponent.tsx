// import { Core } from '@/react-native-sdk';

import useTheme from 'hooks/useTheme';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { Pressable, Text } from 'react-native';
import SNSMobileSDK from '@sumsub/react-native-mobilesdk-module';
import { ActionButton } from 'components/ActionButton';
import { useAuthHelperSlice } from 'containers/AuthHelper/slice';
import { AuthHelperState, IUser } from 'containers/AuthHelper/slice/types';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import ProfileScreen from 'screens/ProfileScreen';
import { translate } from 'i18n';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from './messages';
import AsyncStorage from '@react-native-async-storage/async-storage';

const VerifaiComponent: React.FC<IVerifaiComponentProps> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();

  const { actions: AuthHelperActions, selectors: AuthHelperSelectors } =
    useAuthHelperSlice();
  const { actions: navigationActions } = useNavigationProviderSlice();
  const [approved, setApproved] = useState(false);
  const sumsubToken = useSelector(AuthHelperSelectors.sumsubToken) as string;
  const loading = useSelector(AuthHelperSelectors.loading) as AuthHelperState;

  const user = useSelector(AuthHelperSelectors.user) as IUser;
  const [verifyAvailable, setVerifyAvailable] = useState(false);

  let snsMobileSDK: any;

  function getSumSubToken() {
    dispatch(AuthHelperActions.getSumSubToken({ id: user.id }));
  }

  useEffect(() => {
    async function go() {
      const verifyAvailableStorage = await AsyncStorage.getItem(
        'verifyAvailable',
      );
      if (!!verifyAvailableStorage) setVerifyAvailable(true);
    }

    go();
  }, []);

  async function buildSDK() {
    // From your backend get an access token for the applicant to be verified.
    // The token must be generated with `levelName` and `userId`,
    // where `levelName` is the name of a level configured in your dashboard.
    //
    // The sdk will work in the production or in the sandbox environment
    // depend on which one the `accessToken` has been generated on.
    //

    const sumsubTokenCall = await SNSMobileSDK.init(sumsubToken, () => {
      // this is a token expiration handler, will be called if the provided token is invalid or got expired
      // call your backend to fetch a new access token (this is just an example)

      // return a fresh token from here
      getSumSubToken();
      return sumsubToken;
    });

    if (!sumsubTokenCall.accessToken) return;

    snsMobileSDK = sumsubTokenCall
      .withHandlers({
        onActionResult: (result: any) => {
          console.log('onActionResult: ' + JSON.stringify(result));

          // you must return a `Promise` that in turn should be resolved with
          // either `cancel` to force the user interface to close, or `continue` to proceed as usual
          return new Promise((resolve) => {
            resolve('continue');
          });
        },
        // Optional callbacks you can use to get notified of the corresponding events
        onStatusChanged: (event: {
          prevStatus: string;
          newStatus: string;
        }) => {},
        onLog: (event: { message: string }) => {
          console.log('onLog: [Idensic] ' + event.message);
        },
      })
      .withDebug(true)
      .withLocale('en') // Optional, for cases when you need to override the system locale
      .build();
  }

  useEffect(() => {
    getSumSubToken();
  }, []);

  useEffect(() => {
    async function start() {
      await buildSDK();
      // launchSNSMobileSDK();
    }
    if (sumsubToken) {
      start();
    }
  }, [sumsubToken]);

  let launchSNSMobileSDK = () => {
    console.log(snsMobileSDK);
    if (!snsMobileSDK) return buildSDK();
    snsMobileSDK
      .launch()
      .then((result: any) => {
        if (result.status === 'Approved') {
          // do something
          setApproved(true);

          dispatch(
            AuthHelperActions.updateVerificationStatus({
              client_id: user.id || '',
              verified: true,
            }),
          );
        } else {
          // show try again menu
        }
      })
      .catch((err: any) => {
        // show try again menu

        console.log('SumSub SDK Error: ' + JSON.stringify(err), err);
      });
  };

  return (
    <>
      {!verifyAvailable ? (
        <>
          <FormattedMessage
            customFontFamily="POPPINS_MEDIUM"
            style={[
              {
                textAlign: 'center',
                paddingHorizontal: theme.space.s,
                marginTop: theme.space.m,
                fontWeight: '600',
              },
            ]}>
            {translate(
              messages.approveAbility.scope,
              messages.approveAbility.options,
            )}
          </FormattedMessage>
        </>
      ) : (
        <>
          <FormattedMessage
            customFontFamily="POPPINS_MEDIUM"
            style={[
              {
                textAlign: 'center',
                paddingHorizontal: theme.space.s,
                marginVertical: theme.space.m,
                fontWeight: '600',
              },
            ]}>
            {translate(
              messages.readyToVerify.scope,
              messages.readyToVerify.options,
            )}
          </FormattedMessage>
          <ActionButton
            buttonStyle={{ marginHorizontal: theme.space.m }}
            loading={!!loading.sumsubToken}
            onPress={launchSNSMobileSDK}
            title={translate(
              messages.startVerification.scope,
              messages.startVerification.options,
            )}
          />
        </>
      )}

      <ProfileScreen
        onSubmit={() => {
          setVerifyAvailable(true);
          AsyncStorage.setItem('verifyAvailable', 'true');
        }}
        company={true}></ProfileScreen>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export interface IVerifaiComponentProps {}
export default VerifaiComponent;
