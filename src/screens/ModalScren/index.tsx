import { View, Text, Image } from 'react-native';
import React, { useEffect, useMemo, useRef } from 'react';
import { Modalize } from 'react-native-modalize';
import BottomSheet from 'components/BottomSheet.tsx';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import { useDispatch } from 'react-redux';
import { FormattedMessage } from 'components/FormattedMessage';
import { ActionButton } from 'components/ActionButton';
import { SCREENS } from 'navigators/constants';
import useTheme from 'hooks/useTheme';

export default function ModalScreen({ route }: { route: React.ReactNode }) {
  const childrenKey = route?.params.childrenKey;
  const theme = useTheme();
  console.log(childrenKey, 'KEY');
  const modalizeRef = useRef<Modalize>(null);
  const { actions: navigationActions } = useNavigationProviderSlice();
  const dispatch = useDispatch();

  const children = useMemo(() => {
    if (childrenKey === 'questionMark') {
      return (
        <View
          style={{
            alignItems: 'center',
            width: '100%',
            height: '100%',
            paddingVertical: 10,
          }}>
          <Image
            source={require('../../assets/logoLong.png')}
            style={{
              width: 180,
              height: 70,
              marginBottom: 18,
            }}></Image>
          <View
            style={{
              height: '100%',
              width: '80%',
            }}>
            <FormattedMessage
              style={{
                textAlign: 'center',
                fontSize: 16,
                fontWeight: '600',
                color: 'black',
                marginBottom: 18,
              }}
              customFontFamily="POPPINS_MEDIUM">
              Сollect points and earn rewards to spend it our app
            </FormattedMessage>
            <View
              style={{
                width: '100%',
                height: 80,
                marginTop: 10,
                paddingHorizontal: 20,
                // justifyContent: 'center',
              }}>
              <View
                style={{
                  position: 'absolute',
                  top: 0,
                  height: 30,
                  width: 30,
                  borderRadius: 25,
                  backgroundColor: theme.colors.primary,
                  zIndex: 1,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <Text
                  style={{
                    color: 'white',
                  }}>
                  1
                </Text>
              </View>
              <View
                style={{
                  width: '100%',
                  flexDirection: 'row',
                }}>
                <Image
                  source={require('../../assets/studyIcon.png')}
                  style={{ width: 64, height: 64, marginTop: 5 }}
                />
                <View
                  style={{
                    width: '80%',
                    justifyContent: 'space-around',
                    paddingStart: 10,
                  }}>
                  <FormattedMessage
                    style={{
                      fontSize: theme.fontSizes.h2.md,
                      fontWeight: 'bold',
                    }}>
                    Book
                  </FormattedMessage>
                  <FormattedMessage
                    style={{
                      fontSize: theme.fontSizes.h4.sm,
                      fontWeight: '600',
                    }}>
                    your treatment with us
                  </FormattedMessage>
                </View>
              </View>
            </View>
            <View
              style={{
                width: 2,
                height: 50,
                backgroundColor: theme.colors.primary,
                marginTop: 10,
                marginBottom: 20,
                marginLeft: 20,
              }}></View>
            <View
              style={{
                width: '100%',
                height: 90,
                paddingHorizontal: 20,
                // justifyContent: 'center',
              }}>
              <View
                style={{
                  position: 'absolute',
                  top: 0,
                  height: 30,
                  width: 30,
                  borderRadius: 25,
                  backgroundColor: theme.colors.primary,
                  zIndex: 1,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <Text
                  style={{
                    color: 'white',
                  }}>
                  2
                </Text>
              </View>
              <View
                style={{
                  width: '100%',
                  flexDirection: 'row',
                }}>
                <Image
                  source={require('../../assets/piggyBankIcon.png')}
                  style={{ width: 64, height: 64, marginTop: 5 }}
                />
                <View
                  style={{
                    width: '80%',
                    height: 90,
                    justifyContent: 'space-around',
                    paddingStart: 10,
                  }}>
                  <FormattedMessage
                    style={{
                      fontSize: theme.fontSizes.h2.md,
                      fontWeight: 'bold',
                    }}>
                    Earn
                  </FormattedMessage>
                  <FormattedMessage
                    style={{
                      fontSize: theme.fontSizes.h4.sm,
                      fontWeight: '600',
                    }}>
                    up to 3 points for every £1 you spend
                  </FormattedMessage>
                </View>
              </View>
            </View>
            <View
              style={{
                width: 2,
                height: 50,
                backgroundColor: theme.colors.primary,
                marginTop: 10,
                marginBottom: 20,
                marginLeft: 20,
              }}></View>
            <View
              style={{
                width: '100%',
                height: 70,
                paddingHorizontal: 20,
                // justifyContent: 'center',
              }}>
              <View
                style={{
                  position: 'absolute',
                  top: 0,
                  height: 30,
                  width: 30,
                  borderRadius: 25,
                  backgroundColor: theme.colors.primary,
                  zIndex: 1,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <Text
                  style={{
                    color: 'white',
                  }}>
                  3
                </Text>
              </View>
              <View
                style={{
                  width: '100%',
                  flexDirection: 'row',
                }}>
                <Image
                  source={require('../../assets/payCheckIcon.png')}
                  style={{ width: 64, height: 64, marginTop: 5 }}
                />
                <View
                  style={{
                    width: '80%',
                    height: 110,
                    justifyContent: 'space-around',
                    paddingStart: 10,
                  }}>
                  <FormattedMessage
                    style={{
                      fontSize: theme.fontSizes.h2.md,
                      fontWeight: 'bold',
                    }}>
                    Build
                  </FormattedMessage>
                  <FormattedMessage
                    style={{
                      fontSize: theme.fontSizes.h4.sm,
                      fontWeight: '600',
                    }}>
                    Convert your points into vouchers, and redeem them in our
                    app
                  </FormattedMessage>
                </View>
              </View>
            </View>
            <View style={{ marginTop: 60 }}>
              <ActionButton
                title="Start Booking now"
                onPress={() =>
                  dispatch(
                    navigationActions.navigate({
                      screen: SCREENS.BOOKINGS,
                    } as never),
                  )
                }
              />
            </View>
          </View>
        </View>
      );
    } else {
      <></>;
    }
  }, [childrenKey]);

  useEffect(() => {
    if (modalizeRef.current) {
      modalizeRef.current?.open();
    }
  }, [modalizeRef.current]);
  return (
    <BottomSheet
      modalizeRef={modalizeRef}
      onClose={() => {
        console.log('CLOSE');
        dispatch(navigationActions.goBack({}));
      }}>
      {children}
    </BottomSheet>
  );
}
