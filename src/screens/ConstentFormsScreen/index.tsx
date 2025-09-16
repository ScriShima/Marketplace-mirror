import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  ActivityIndicator,
  PermissionsAndroid,
  Platform,
  Animated,
  Alert,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useHistoryContainerSlice } from 'containers/HistoryContainer/slice';
import { useDispatch, useSelector } from 'react-redux';
import ConsentFormCardComponent from './components/ConsentFormCardComponent';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { FormattedMessage } from 'components/FormattedMessage';
import { translate } from 'i18n';
import messages from './messages';
import { HistoryContainerState } from 'containers/HistoryContainer/slice/types';
import RNFetchBlob from 'react-native-blob-util';
import RNFS from 'react-native-fs';
import { ListEmptyComponent } from 'components/LIstEmptyComponent';
import { Item } from 'native-base';

const ConstentFormsScreen: React.FC<IConstentFormsScreenProps> = ({}) => {
  const { actions: historyActions, selectors: historySelectors } =
    useHistoryContainerSlice();
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const signedForms = useSelector(historySelectors.mySignedForms) as any;
  const formToLoad = useSelector(historySelectors.formToLoad) as any;
  const loading = useSelector(
    historySelectors.loading,
  ) as HistoryContainerState['loading'];
  const [savedPlace, setSavedPlace] = useState('');
  const [selectedForm, setSelectedForm] = useState('');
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

  useEffect(() => {
    if (formToLoad) {
      onDownloadPress();
    }
  }, [formToLoad]);

  function getFormPdf(item: any) {
    dispatch(historyActions.getSignedForm({ form_id: item.id }));
    setSelectedForm(item.form_name);
  }

  async function onDownloadPress() {
    let granted = true;
    if (Platform.OS === 'android') {
      try {
        const permissions = [
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
        ];
        const result = await PermissionsAndroid.requestMultiple(permissions);
        Object.keys(result).forEach((permission) => {
          if (result[permission] !== 'granted') {
            granted = false;
          }
        });
      } catch (err) {
        console.log(err);
        granted = false;
      }
    }

    if (!granted) {
      console.log('Permissions not granted');
      return;
    }

    const { config, fs, fetch } = RNFetchBlob;

    let fPath = Platform.select({
      ios: fs.dirs.DocumentDir,
      android: fs.dirs.DownloadDir,
    });

    fPath = fPath + '/' + selectedForm + Math.random() * 100 + '.pdf';

    const file = formToLoad;
    historyActions.nullifySignedForm({});
    let fileFs;

    try {
      if (Platform.OS === 'ios') {
        fileFs = await fs.createFile(fPath, file, 'base64');
      } else {
        fileFs = await fs.writeFile(fPath, file, 'base64');
      }
    } catch {
      console.log('Failed to write file to disk');
      return;
    }

    try {
      if (Platform.OS === 'ios') {
        await RNFetchBlob.ios.openDocument(fPath);
      } else {
        await RNFetchBlob.android.actionViewIntent(fPath, 'application/pdf');
      }
    } catch {
      console.log('Failed to open file');
      return;
    }
  }

  useEffect(() => {
    dispatch(historyActions.getMySignedForms({}));
  }, []);
  return (
    <>
      {signedForms.length > 0 ? (
        <View style={styles.container}>
          <View style={{ width: '100%' }}>
            <FlatList
              data={signedForms}
              renderItem={({ item }) => (
                <ConsentFormCardComponent
                  onDownloadPress={(client) => getFormPdf(item)}
                  item={item}
                />
              )}
            />
          </View>
        </View>
      ) : loading.mySignedForms ? (
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            marginVertical: 100,
          }}>
          <ActivityIndicator size={'large'} />
        </View>
      ) : (
        <>
          <ListEmptyComponent
            title={translate(
              messages.noSignedForms.scope,
              messages.noSignedForms.options,
            )}
            description={translate(
              messages.signSomething.scope,
              messages.signSomething.options,
            )}
          />
          {/* <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              marginVertical: 100,
            }}>
            <FontAwesome name="wpforms" size={75} color={theme.colors.secondary} />
            <FormattedMessage style={{ fontWeight: '700', fontSize: 20 }}>
              {translate(
                messages.noSignedForms.scope,
                messages.noSignedForms.options,
              )}
            </FormattedMessage>
          </View> */}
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
  container: {
    paddingHorizontal: 10,
  },
}));
export interface IConstentFormsScreenProps {}
export default ConstentFormsScreen;
