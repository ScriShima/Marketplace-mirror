import React, { Component, useEffect, useState } from 'react';
import { bindActionCreators } from 'redux';
import { connect, useDispatch, useSelector } from 'react-redux';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Keyboard,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import useTheme from 'hooks/useTheme';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from './messages';
import { fontSizes } from 'theme';
import ControlledTextInput from 'components/ControlledTextInput';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import { schema } from './validationSchema';
import { translate } from 'i18n';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { SCREENS } from 'navigators/constants';
import { ActionButton } from 'components/ActionButton';
import { useForgotPasswordSlice } from 'containers/ForgotPasswordContainer/slice';
import { TouchableWithoutFeedback } from 'react-native-gesture-handler';

const ForgotPassword: React.FC = ({}) => {
  const theme = useTheme();
  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm({
    resolver: yupResolver(schema),
  });
  const styles = makeStyles();
  const { actions, selectors } = useForgotPasswordSlice();
  const loading = useSelector(selectors.loading) as { getMyPassword: boolean };
  const error = useSelector(selectors.error) as { getMyPassword: any };

  const { actions: navigationActions } = useNavigationProviderSlice();
  const [showEndModal, setShowEndModal] = useState(false);
  const [passwordRequested, setPasswordRequested] = useState(false);

  const dispatch = useDispatch();

  function onSubmit(payload: { email: string }) {
    const { email } = payload;
    dispatch(actions.getMyPassword({ email }));
    setPasswordRequested(true);
  }

  useEffect(() => {
    if (!loading.getMyPassword && passwordRequested) setShowEndModal(true);
  }, [passwordRequested, loading.getMyPassword]);

  useEffect(() => {
    if (showEndModal) {
      dispatch(
        navigationActions.navigate({
          screen: SCREENS.MODAL_OK as never,
          params: {
            title: translate(messages.passwordReset.scope, messages.passwordReset.options),
          },
        }),
      );
    }
  }, [showEndModal]);

  return (
    <>
      <SafeAreaView>
        <FormattedMessage
          customFontFamily="POPPINS_BOLD"
          style={{ paddingLeft: theme.space.s, fontSize: fontSizes.h1.sm }}
          {...messages.forgotPasswordNoQuestion}></FormattedMessage>
        <FormattedMessage
          customFontFamily="POPPINS_MEDIUM"
          style={{
            paddingLeft: theme.space.s,
            fontSize: fontSizes.medium,
            color: theme.colors.grayColor,
          }}
          {...messages.enterYourRegistered}></FormattedMessage>

        <View
          style={[
            styles.inputContainer,
            {
              borderColor: errors.email?.message ? 'red' : '#aeaeaeb0',
            },
          ]}>
          <ControlledTextInput
            control={control}
            label="Email"
            name="email"
            placeholderTextColor={'#aeaeaeb0'}
            staticHolder={translate(
              messages.email.scope,
              messages.email.options,
            )}
            errorMessage={''}
            keyboardType={'email-address'}
            inputStyle={styles.input}
          />
        </View>
        {errors.email?.message && (
          <FormattedMessage
            style={{
              color: 'red',
              paddingBottom: theme.space.s,
              paddingHorizontal: theme.space.s,
            }}>
            {errors.email?.message}
          </FormattedMessage>
        )}

        <View style={{ marginHorizontal: theme.space.s }}>
          <ActionButton
            disabled={loading.getMyPassword}
            loading={loading.getMyPassword}
            title={'Submit'}
            onPress={handleSubmit(onSubmit)}
            buttonStyle={styles.actionButton}
          />
        </View>
      </SafeAreaView>
    </>
  );
};
const makeStyles = makeStyleSheet((theme) => ({
  inputContainer: {
    borderWidth: 1,
    borderRadius: theme.space.s,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.space.xxs,
    marginBottom: theme.space.s,
    marginHorizontal: theme.space.s,
  },
  input: {
    borderWidth: 0,
    flexDirection: 'row',
  },
  actionButton: {
    marginTop: 10,
    paddingVertical: theme.space.xxs,
    backgroundColor: theme.colors.primary,
    borderRadius: theme.space.s,
  },
  modal: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    backgroundColor: theme.colors.textColor,
    flex: 1,
  },
  centeredView: {
    flex: 1,
  },

  modalView: {
    alignSelf: 'center',
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',

    marginTop: 12,
  },
  container: {
    position: 'relative',
    minHeight: 160,
    maxHeight: 400,
  },
}));

// const styles = StyleSheet.create({
//   modal: {
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   centeredView: {
//     flex: 1,
//   },

//   modalView: {
//     alignSelf: 'center',
//     position: 'absolute',
//     justifyContent: 'center',
//     alignItems: 'center',

//     marginTop: 12,
//   },
//   container: {
//     position: 'relative',
//     minHeight: 160,
//     maxHeight: 400,
//   },
//   top: {
//     position: 'absolute',
//     top: 0,
//     height: 16,
//     right: 0,
//     left: 0,
//     flexDirection: 'row',
//   },
//   topLeft: {
//     backgroundColor: colorEbonyClayLighter,
//     borderBottomRightRadius: 0,
//     borderTopRightRadius: 8,
//     borderTopLeftRadius: 16,
//     height: 16,
//     flexShrink: 1,
//     flexGrow: 1,
//   },
//   topCenter: {
//     width: 75,
//     height: 16,
//   },
//   topRight: {
//     backgroundColor: colorEbonyClayLighter,
//     borderBottomLeftRadius: 0,
//     borderTopLeftRadius: 8,
//     borderTopRightRadius: 16,
//     height: 16,
//     flexShrink: 1,
//     flexGrow: 1,
//   },
//   bottom: {
//     backgroundColor: colorEbonyClayLighter,
//     borderBottomLeftRadius: 16,
//     borderBottomRightRadius: 16,
//     position: 'absolute',
//     top: 16,
//     bottom: 0,
//     right: 0,
//     left: 0,
//   },
//   bottomWithoutIcon: {
//     top: 0,
//     borderTopLeftRadius: 16,
//     borderTopRightRadius: 16,
//   },
//   icon: {
//     backgroundColor: colorEbonyClayLighter,
//     borderRadius: 19,
//     borderWidth: 5,
//     width: 75,
//     height: 75,
//     position: 'absolute',
//     top: -35,
//     alignSelf: 'center',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   buttons: {
//     marginTop: 16,
//     alignSelf: 'stretch',
//   },
//   buttonsRow: {
//     flexDirection: 'row',
//     backgroundColor: colorEbonyClayLighter,
//     borderRadius: 16,
//   },

//   content: {
//     paddingHorizontal: 10,
//     paddingBottom: 8,
//     flexGrow: 1,
//     flexShrink: 1,
//     backgroundColor: colorEbonyClayLighter,
//     borderRadius: 22,
//     margin: 50,

//     height: '100%',
//   },
//   contentWithoutIcon: {
//     paddingTop: 8,
//   },
//   stickerInput: {
//     alignSelf: 'center',
//     color: mainColor,
//     width: '100%',
//     minWidth: 200,
//     maxHeight: 90,
//   },
//   starText: {
//     color: mainColor,
//     padding: 10,
//     textAlign: 'center',
//     fontWeight: '600',
//     maxWidth: 110,
//   },

//   text: {
//     color: mainColor,
//     textAlign: 'center',
//     fontWeight: '600',
//   },
//   bigText: {
//     color: mainColor,
//     fontSize: 26,
//     textAlign: 'center',
//     fontWeight: '600',
//   },
//   buttonText: {
//     fontSize: 13,
//   },
//   buttonCancelText: {
//     color: colorWaterloo,
//   },
//   buttonContainer: {
//     marginTop: 16,
//   },
//   button: {
//     padding: 15,
//   },
//   userName: {
//     fontSize: 16,
//     color: theme.colors.background,
//     fontWeight: '600',
//   },
//   userNickname: {
//     fontSize: 12,
//     color: colors.BackgroundgreyColor,
//     fontWeight: '600',
//   },
//   inviterImage: {
//     marginTop: 10,
//     width: 300,
//     height: 200,
//     borderRadius: 16,
//     resizeMode: 'cover',
//   },
//   img: {
//     width: 50,
//     height: 50,
//     borderRadius: 12,
//     marginRight: 12,
//   },
//   stickerStarPreviewContainer: {
//     minWidth: 140,
//     minHeight: 140,
//   },

//   stickerStarPreview: {
//     backgroundColor: colorPortGoreDarker,
//   },
//   stickerSimplePreview: {
//     paddingVertical: 5,
//     paddingHorizontal: 12,
//     maxWidth: 300,

//     borderRadius: 15,
//     borderWidth: 1,
//     backgroundColor: colorPortGoreDarker,
//     borderColor: mainColor,
//   },
//   stickerPreviewContainer: {
//     zIndex: 2,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   chooseStickerContainer: {
//     alignSelf: 'flex-end',
//     marginVertical: 16,
//   },

//   chooseSticker: {
//     marginHorizontal: 10,
//     borderRadius: 15,
//     backgroundColor: colors.BackgroundgreyColor,
//   },
// });
export default ForgotPassword;
