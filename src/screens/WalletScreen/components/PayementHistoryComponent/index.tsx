import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  Platform,
  PermissionsAndroid,
  Animated,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { FormattedMessage } from 'components/FormattedMessage';
import { useDispatch, useSelector } from 'react-redux';
import { usePaymentContainerSlice } from 'containers/PaymentContainer/slice';
import { PaymentContainerState } from 'containers/PaymentContainer/slice/types';
import messages from '../../messages';
import PaymentCardHistoryComponent from '../PayementCardHistory';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { functions } from 'lodash';
import { useFocusEffect } from '@react-navigation/native';
import { useCurrencyContainerSlice } from 'containers/CurrencyContainer/slice';
import { ICurrency } from 'containers/CurrencyContainer/slice/types';
import { translate } from 'i18n';
import { useHistoryContainerSlice } from 'containers/HistoryContainer/slice';
import { HistoryContainerState } from 'containers/HistoryContainer/slice/types';
import InvoiceCardHistory from '../InvoiceCardHistory';
import MyBalanceCardComponent from 'screens/InvoicesScreen/components/MyBalanceCardComponent';
import axios from 'axios';
import { BASE_URL } from 'utils';
import RNFetchBlob from 'react-native-blob-util';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RNFS from 'react-native-fs';
import FileViewer from 'react-native-file-viewer';

const PaymentHistoryComponent: React.FC<
  IPaymentHistoryComponentProps
> = ({}) => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const styles = makeStyles();
  const {
    actions: paymentContainerActions,
    selectors: paymentContainerSelectors,
  } = usePaymentContainerSlice();
  const {
    actions: historyContainerActions,
    selectors: historyContainerSelectors,
  } = useHistoryContainerSlice();

  function refresh() {
    getInvoices();
  }
  const [savedPlace, setSavedPlace] = useState('');
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(0)).current;

  function onShowAnimation() {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 3000,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
    Animated.sequence([
      Animated.timing(translateAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(translateAnim, {
        toValue: 0,
        duration: 3500,
        useNativeDriver: true,
      }),
      Animated.timing(translateAnim, {
        toValue: 500,
        duration: 0,
        useNativeDriver: true,
      }),
    ]).start();
  }

  const myInvoices = useSelector(
    historyContainerSelectors.myInvoices,
  ) as HistoryContainerState['myInvoices'];
  const invoicePdf = useSelector(
    historyContainerSelectors.invoicePdf,
  ) as HistoryContainerState['invoicePdf'];
  const mypayments = useSelector(
    paymentContainerSelectors.mypayments,
  ) as PaymentContainerState['mypayments'];
  const historyContainerLoading = useSelector(
    historyContainerSelectors.loading,
  ) as HistoryContainerState['loading'];

  // function getPayments(nextPage?: boolean) {
  //   console.log('aaa');
  //   if (!paymentContainerLoading.mypayment)
  //     dispatch(
  //       paymentContainerActions.getMyPayments({
  //         next_page: nextPage ? mypayments.next_page : '',
  //       }),
  //     );
  // }

  function getInvoices() {
    if (!historyContainerLoading.myInvoices)
      dispatch(historyContainerActions.getMyInvoices({}));
  }

  useFocusEffect(
    React.useCallback(() => {
      getInvoices();
    }, []),
  );

  async function onDownloadPress(id: string) {
    if (Platform.OS === 'android') {
      try {
        PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          {
            title: 'download pdf',
            message: 'storage_permission',
            buttonPositive: 'OK',
            buttonNegative: 'Cancel',
          },
        );
      } catch (err) {
        //To handle permission related issue
        return;
      }
    }

    console.log('a.data.data.pdf');

    const { config, fs, fetch } = RNFetchBlob;

    let token = await AsyncStorage.getItem('@token');
    token = token!.toString();

    const a = await axios({
      method: 'post',
      url: `${BASE_URL}/api`,
      headers: {
        'User-Agent': 'ClinicSoftwareMarketplace',
        Bearer: token,

        'Content-Type': 'application/json',
      },
      data: {
        action: 'get_invoice_pdf',
        invoice_id: `${id}`,
      },
    });

    //   let fPath = Platform.select({
    //     ios: fs.dirs.DocumentDir,
    //     android: fs.dirs.DownloadDir,
    //  });

    //  fPath = `${fPath}/pdfFileName.pdf`;

    //  if (Platform.OS === PlatformTypes.IOS) {
    //      await fs.createFile(fPath, base64Data, "base64");
    //  } else {
    //      await <fs className="writeFi"></fs>le(fPath, base64Data, "base64");
    //  }
    let fPath = Platform.select({
      ios: fs.dirs.DocumentDir,
      android: fs.dirs.DownloadDir,
    });

    fPath = fPath + '/' + id + Math.random() * 100 + '.pdf';
    let fileFs;

    try {
      if (Platform.OS === 'ios') {
        fileFs = await fs.createFile(fPath, a.data.data.pdf, 'base64');
      } else {
        fileFs = await fs.writeFile(fPath, a.data.data.pdf, 'base64');
      }
    } catch (e) {
      try {
        await RNFS.writeFile(
          RNFS.ExternalDirectoryPath + '/' + id + '.pdf',
          a.data.data.pdf,
          'base64',
        );
      } catch (e) {
        console.log(e, ' baseWithPdf');
        try {
          await RNFetchBlob.fs.writeFile(fPath, a.data.data.pdf, 'base64');
        } catch (e) {
          console.log(e, ' sds23423dds');
        }
      }
    }

    FileViewer.open(fPath)
      .then(() => {
        // success
        console.log('aaaa');
      })
      .catch((error) => {
        console.error(error, 'bbbb');
      });

    // Notifications.postLocalNotification({
    //   title: translate(messages.toastView.scope, messages.toastView.options),
    //   body: RNFS.ExternalDirectoryPath + '/marketplace' + id + '.pdf',
    //   identifier: '',
    //   payload: undefined,
    //   sound: '',
    //   badge: 0,
    //   type: '',
    //   thread: '',
    // });

    setSavedPlace(fPath);
    onShowAnimation();
    // config(options)
    //   .fetch(
    //     'POST',
    //     'https://z.clinicsoftware.com/en/api',
    //     {
    //       'User-Agent': 'ClinicSoftwareMarketplace',
    //       Authorization: 'Bearer ' + token,
    //       Bearer: token,
    //       'Access-Control-Allow-Origin': '*',
    //       'Content-Type': 'multipart/form-data',
    //     },
    //     [{ action: 'get_invoice_pdf', invoice_id: `${id}` }],
    //   )
    //   .then((res) => {
    //     //Showing alert after successful downloading
    //   })
    //   .catch(console.log);
  }

  return (
    <>
      {!!myInvoices.length ? (
        <>
          <FormattedMessage
            customFontFamily="POPPINS_MEDIUM"
            {...messages.payHistory}
            style={{
              padding: theme.space.m,
              paddingBottom: theme.space.m,
            }}
          />
          <View style={{ flex: 1 }}>
            <FlatList
              // onEndReached={endReached}
              contentContainerStyle={{
                paddingHorizontal: theme.space.xxs,
              }}
              showsVerticalScrollIndicator={false}
              keyExtractor={(item) => item.id}
              data={myInvoices}
              refreshControl={
                <RefreshControl
                  refreshing={historyContainerLoading.myInvoices}
                  onRefresh={() => refresh()}></RefreshControl>
              }
              renderItem={({ item }) => (
                <MyBalanceCardComponent
                  onDownloadPress={onDownloadPress}
                  item={item}
                />
              )}
              ListFooterComponent={
                historyContainerLoading.myInvoices ? (
                  <ActivityIndicator></ActivityIndicator>
                ) : null
              }
            />
          </View>
        </>
      ) : historyContainerLoading.myInvoices ? (
        <ActivityIndicator></ActivityIndicator>
      ) : (
        <>
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              marginVertical: 100,
            }}>
            <MaterialIcons
              name="payments"
              size={75}
              color={theme.colors.secondary}
            />
            <FormattedMessage
              style={{ fontWeight: '700', fontSize: 20 }}
              {...messages.paymentHistory}></FormattedMessage>
          </View>
        </>
      )}
      <Animated.View
        style={[
          { opacity: fadeAnim, transform: [{ translateY: translateAnim }] },
          {
            justifyContent: 'center',
            width: '100%',
            position: 'absolute',
            bottom: 30,
            flexDirection: 'row',
          },
        ]}>
        <View
          style={{
            backgroundColor: theme.colors.background,
            borderRadius: theme.space.s,
            padding: 10,
            flexDirection: 'row',
            alignItems: 'center',
            width: '90%',
          }}>
          <FormattedMessage
            style={{
              fontSize: theme.fontSizes.medium,
              marginRight: 5,
              flex: 1,
            }}
            customFontFamily="POPPINS_MEDIUM">
            {translate(messages.savedTo.scope, messages.savedTo.options)}
          </FormattedMessage>

          <FormattedMessage
            style={{ fontSize: theme.fontSizes.small, flex: 3 }}>
            {savedPlace}
          </FormattedMessage>
        </View>
      </Animated.View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export interface IPaymentHistoryComponentProps {}
export default PaymentHistoryComponent;
