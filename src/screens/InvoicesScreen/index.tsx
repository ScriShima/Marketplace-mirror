import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  Platform,
  PermissionsAndroid,
  Animated,
  RefreshControl,
} from 'react-native';
import FileViewer from 'react-native-file-viewer';
import useTheme from 'hooks/useTheme';
import { useDispatch, useSelector } from 'react-redux';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useHistoryContainerSlice } from 'containers/HistoryContainer/slice';
import {
  HistoryContainerState,
  IBalanceList,
} from 'containers/HistoryContainer/slice/types';
import { useEffect } from 'react';
import MyBalanceCardComponent from './components/MyBalanceCardComponent';
import { FormattedMessage } from 'components/FormattedMessage';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import messages from './messages';
import JSONTree from 'react-native-json-tree';
import { useFocusEffect } from '@react-navigation/native';
import RNFetchBlob from 'react-native-blob-util';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { writeFile } from 'react-native-fs';
import { BASE_URL } from 'utils';
import { translate } from 'i18n';
import RNFS from 'react-native-fs';
import { ListEmptyComponent } from 'components/LIstEmptyComponent';
import { Notifications } from 'react-native-notifications';
import moment from 'moment';
import { log } from 'react-native-reanimated';
// const RNFS = require('react-native-fs');

const InvoicesScreen: React.FC<IInvoicesScreenProps> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const [refreshing, setRefreshing] = useState(false);
  const [savedPlace, setSavedPlace] = useState('');

  const {
    selectors: historyContainerSelectors,
    actions: historyContainerActions,
  } = useHistoryContainerSlice();
  const myInvoices = useSelector(
    historyContainerSelectors.myInvoices,
  ) as HistoryContainerState['myInvoices'];
  const invoicePdf = useSelector(
    historyContainerSelectors.invoicePdf,
  ) as HistoryContainerState['invoicePdf'];
  const loading = useSelector(
    historyContainerSelectors.loading,
  ) as HistoryContainerState['loading'];
  useFocusEffect(
    React.useCallback(() => {
      dispatch(historyContainerActions.getMyInvoices({}));
    }, []),
  );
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

  // useEffect(() => {
  //   Notifications.events().registerNotificationOpened(
  //     (notification, completion) => {
  //       if (path?.slice(-10) === `${moment().format('HH mm')}.jpeg`) {
  //         FileViewer.open(path)
  //           .then(() => {
  //             // success
  //           })
  //           .catch((error) => {
  //             console.error(error);
  //           });
  //         completion();
  //       }
  //     },
  //   );

  // }, [])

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

    const { config, fs, fetch } = RNFetchBlob;
    console.log('WORK------------------');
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
    const baseWithPdf = 'data:application/pdf,' + a.data.data.pdf;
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

  function onRefresh() {
    dispatch(historyContainerActions.getMyInvoices({}));
  }

  useEffect(() => {
    setRefreshing(loading.myInvoices);
  }, [loading.myInvoices]);

  return (
    <>
      {myInvoices?.length > 0 ? (
        <View style={styles.container}>
          <FlatList
            refreshControl={
              <RefreshControl
                style={{ marginTop: 10 }}
                refreshing={refreshing}
                onRefresh={onRefresh}
              />
            }
            showsVerticalScrollIndicator={false}
            keyExtractor={(item) => item.id + ''}
            data={myInvoices}
            renderItem={({ item }) => (
              <MyBalanceCardComponent
                onDownloadPress={onDownloadPress}
                item={item}
              />
            )}
          />
        </View>
      ) : loading.myInvoices ? (
        <View
          style={{
            marginVertical: 100,

            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <ActivityIndicator size={'large'}></ActivityIndicator>
        </View>
      ) : (
        <ListEmptyComponent
          title={translate(
            messages.noinvoices.scope,
            messages.noinvoices.options,
          )}
          description={translate(
            messages.bookSomething.scope,
            messages.bookSomething.options,
          )}
        />
        // <>
        //   <View
        //     style={{
        //       justifyContent: 'center',
        //       alignItems: 'center',
        //       marginVertical: 100,
        //     }}>
        //     <FontAwesome name="wpforms" size={75} color={theme.colors.secondary} />
        //     <FormattedMessage
        //       style={{ fontWeight: '700', fontSize: 20 }}
        //       {...messages.noinvoices}></FormattedMessage>
        //   </View>
        // </>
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
  container: {
    paddingBottom: theme.space.l,
  },
}));
export interface IInvoicesScreenProps {}
export default InvoicesScreen;
