import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { usePaymentContainerSlice } from 'containers/PaymentContainer/slice';
import { useDispatch, useSelector } from 'react-redux';
import { PaymentContainerState } from 'containers/PaymentContainer/slice/types';
import RadioButton from 'components/RadioButton';
import { FormattedMessage } from 'components/FormattedMessage';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { CardField, useStripe } from '@stripe/stripe-react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import messages from 'screens/PaymentPageScreen/messages';
import { Modalize } from 'react-native-modalize';
import { ActionButton } from 'components/ActionButton';
import { translate } from 'i18n';
import { showAlertAction } from 'providers/AlertsProvider/actions';

const AddCardScreen: React.FC<IAddCardScreenProps> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();

  const paymentModalRef = useRef<Modalize>(null);
  const { confirmPayment, createToken } = useStripe();

  const {
    selectors: paymentContainerSelectors,
    actions: paymentContainerActions,
  } = usePaymentContainerSlice();

  const addCardLoading = (
    useSelector(
      paymentContainerSelectors.loading,
    ) as PaymentContainerState['loading']
  ).addCard;
  const cards = useSelector(
    paymentContainerSelectors.cards,
  ) as PaymentContainerState['cards'];

  const [createTokenLoading, setCreateTokenLoading] = useState<boolean>(false);

  const saveCard = async () => {
    setCreateTokenLoading(true);

    const { error, token } = await createToken({
      type: 'Card',
      // address: {
      //   line1: 'Some Address',
      // },
      // name: '',
      // currency: 'usd',
    });
    if (token) {
      dispatch(
        paymentContainerActions.saveStripeCard({ card_token: token.id }),
      );
    }
    if (error) {
      dispatch(
        showAlertAction({
          title: error.localizedMessage,
          duration: 3000,
          gravity: 'top',
          type: 'warning',
        }),
      );
    }
    setCreateTokenLoading(false);
  };

  return (
    <>
      <View style={styles.container}>
        <FormattedMessage
          customFontFamily="POPPINS_MEDIUM"
          {...messages.cardDetails}
          style={{
            padding: theme.space.m,
            paddingBottom: 0,
          }}></FormattedMessage>
        <CardField
          postalCodeEnabled={false}
          placeholders={{ number: '4242 4242 4242 4242' }}
          cardStyle={{
            backgroundColor: theme.colors.background,
          }}
          style={{
            width: '100%',
            height: 50,
            marginVertical: 30,
            backgroundColor: theme.colors.background,
          }}
        />

        <View
          style={{
            paddingVertical: theme.space.s,
            paddingHorizontal: theme.space.xxl,
          }}>
          <ActionButton
            title={translate(
              messages.saveCard.scope,
              messages.saveCard.options,
            )}
            onPress={saveCard}
            disabled={false}
            loading={addCardLoading || createTokenLoading}
          />
        </View>
      </View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    backgroundColor: theme.colors.background,
    flex: 1,
  },
}));
export interface IAddCardScreenProps {}
export default AddCardScreen;
