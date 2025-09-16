import { ActionButton } from 'components/ActionButton';
import useTheme from 'hooks/useTheme';
import { translate } from 'i18n';
import messages from 'navigators/messages';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';
import React from 'react';
import { SafeAreaView, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { useDispatch } from 'react-redux';
import GiftCardPreview from 'screens/CardPaymentScreen/GiftCardPreview/GiftCardPreview';
import GiftCardPreviewNew from 'screens/CardPaymentScreen/GiftCardPreviewNew';
import { makeStyleSheet } from 'utils/makeStyleSheet';
// import {  } from 'react-native-gesture-handler';

export interface IGiftCardPreviewScreenProps {
  route: {
    params: {
      amount: number;
      height: number;
      item: any;
      buyAvailable?: boolean;
      onChooseVoucher?: () => void;
      message?: string;
      email?: string;
    };
  };
}

const GiftCardPreviewScreen: React.FC<IGiftCardPreviewScreenProps> = ({
  route,
}) => {
  const { amount, item, email, message } = route.params;
  const theme = useTheme();
  const dispatch = useDispatch();
  const { actions: navigationActions } = useNavigationProviderSlice();

  return (
    <SafeAreaView>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View
          style={{
            padding: theme.space.s,
            flexDirection: 'row',
            justifyContent: 'space-evenly',
          }}>
          <GiftCardPreviewNew
            email={email}
            message={message}
            amount={amount}
            item={item}></GiftCardPreviewNew>
        </View>
        <ActionButton
          buttonStyle={{ marginHorizontal: theme.space.s }}
          onPress={() => {
            dispatch(navigationActions.goBack({}));
          }}
          title={translate(messages.goBack.scope, messages.goBack.options)}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export { GiftCardPreviewScreen };
