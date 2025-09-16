import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Image,
  Share,
  SectionList,
  Text,
  Platform,
  Touchable,
  TouchableOpacity,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { FormattedMessage } from 'components/FormattedMessage';
import { fontSizes } from 'theme';
import { ActionButton } from 'components/ActionButton';
import { useDispatch, useSelector } from 'react-redux';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FlatList } from 'react-native-gesture-handler';
import { loadState } from 'utils/localStorage';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useAuthHelperSlice } from 'containers/AuthHelper/slice';
import { IUser } from 'containers/AuthHelper/slice/types';
import AnimatedCheckbox from 'react-native-checkbox-reanimated';
import CheckboxRow from 'components/CheckboxRow';
import { Picker } from '@react-native-picker/picker';
import ModalSelector from 'react-native-modal-selector';
import countries from '../../assets/country-by-flag.json';
import { translate } from 'i18n';
import messages from './messages';
import { SvgUri } from 'react-native-svg';
import RowButton from 'components/RowButton';
import { useNavigationProviderSlice } from 'providers/NavigationProvider/slice';

const ChangeCountryScreen: React.FC<IChangeCountryScreenProps> = ({}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const { actions: authActions, selectors: authSelectors } =
    useAuthHelperSlice();
  const { actions: navigationActions } = useNavigationProviderSlice();
  const user = useSelector(authSelectors.user) as {
    name: any;
    surname: any;
    email: any;
    phone: any;
    country: string;
  };

  const [selectedCountry, setSelectedCountry] = useState(
    user?.country || 'United Kingdom',
  );
  const modalRef = useRef(null);

  useEffect(() => {
    updateProfileCountry();
  }, [selectedCountry]);

  function updateProfileCountry() {
    dispatch(
      authActions.updateProfile({
        noBack: true,
        country: selectedCountry,
      }),
    );
  }

  useEffect(() => {
    if (Platform.OS === 'android' && !!modalRef?.current)
      modalRef?.current?.open();
  }, [!!modalRef?.current]);

  return (
    <View style={styles.container}>
      {Platform.OS === 'ios' ? (
        <Picker
          itemStyle={{ color: theme.colors.textColor }}
          selectedValue={selectedCountry}
          onValueChange={(itemValue, itemIndex) => {
            setSelectedCountry(itemValue);
          }}>
          {countries.map((item, key) => (
            <Picker.Item
              color={theme.colors.textColor}
              style={{ color: theme.colors.textColor }}
              key={key}
              label={item.country}
              value={item.country}></Picker.Item>
          ))}
        </Picker>
      ) : (
        <ModalSelector
          ref={modalRef}
          overlayStyle={{
            backgroundColor: theme.colors.background,

            padding: 0,
            paddingTop: theme.insets.top,
            paddingBottom: theme.insets.top,
          }}
          customSelector={
            <RowButton
              style={{ padding: theme.space.s, width: '100%' }}
              rightArrow
              text={selectedCountry}
              onPress={() => {
                modalRef?.current?.open();
              }}
            />
          }
          initValue={
            selectedCountry ||
            translate(
              messages.selectCountry.scope,
              messages.selectCountry.options,
            )
          }
          optionContainerStyle={{
            padding: 0,
            backgroundColor: theme.colors.background,
          }}
          optionStyle={{
            borderBottomWidth: 0,
            backgroundColor: theme.colors.background,
          }}
          data={countries.map((item, key) => {
            return {
              key,
              label: item.country,
              component: (
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                  }}>
                  <FormattedMessage>{item.country}</FormattedMessage>
                  {!!item.image && (
                    <SvgUri height={30} width={30} uri={item.image} />
                  )}
                </View>
              ),
            };
          })}
          selectStyle={{ borderWidth: 0, alignSelf: 'flex-start' }}
          selectedItemTextStyle={{ color: theme.colors.primary }}
          initValueTextStyle={{ color: theme.colors.contrast }}
          touchableStyle={{}}
          onModalClose={() => {
            if (Platform.OS === 'android')
              return dispatch(navigationActions.goBack({}));
          }}
          onChange={(option) => {
            setSelectedCountry(option.label);
          }}
        />
      )}
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    paddingHorizontal: theme.space.s,
  },
  sectionTitle: {
    fontSize: theme.fontSizes.large,
  },
}));
export interface IChangeCountryScreenProps {}
export default ChangeCountryScreen;
