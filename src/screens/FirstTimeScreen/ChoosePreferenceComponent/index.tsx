import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'utils/makeStyleSheet';

import { FormattedMessage } from 'components/FormattedMessage';
import messages from '../messages';
import { translate } from 'i18n';
import { ActionButton } from 'components/ActionButton';

const ChoosePreferenceComponent: React.FC<IChoosePreferenceComponentProps> = ({
  onChoose,
}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const [genderSelect, setGenderSelect] = useState<string>('all');

  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <FormattedMessage customFontFamily="POPPINS_BOLD" style={styles.title}>
          {translate(
            messages.whatServicesDoYouWantToSee.scope,
            messages.whatServicesDoYouWantToSee.options,
          )}
        </FormattedMessage>
      </View>
      <View>
        <ActionButton
          onPress={() => {
            setGenderSelect('all');
            onChoose();
          }}
          textStyle={{
            color:
              genderSelect !== 'all'
                ? theme.colors.text?.primary
                : theme.colors.background,
          }}
          buttonStyle={
            genderSelect !== 'all' ? { backgroundColor: 'transparent' } : null
          }
          title={translate(
            messages.showMeEverything.scope,
            messages.showMeEverything.options,
          )}
          fontSize={20}
        />
        <View style={styles.buttonContainer}>
          <ActionButton
            onPress={() => {
              setGenderSelect('man');
              onChoose();
            }}
            textStyle={{
              color:
                genderSelect !== 'man'
                  ? theme.colors.text?.primary
                  : theme.colors.background,
            }}
            buttonStyle={
              genderSelect !== 'man' ? { backgroundColor: 'transparent' } : null
            }
            title={translate(messages.forMen.scope, messages.forMen.options)}
            fontSize={20}
          />
          <ActionButton
            onPress={() => {
              setGenderSelect('woman');
              onChoose();
            }}
            textStyle={{
              color:
                genderSelect !== 'woman'
                  ? theme.colors.text?.primary
                  : theme.colors.background,
            }}
            buttonStyle={
              genderSelect !== 'woman'
                ? { backgroundColor: 'transparent' }
                : null
            }
            title={translate(
              messages.forWomen.scope,
              messages.forWomen.options,
            )}
            fontSize={20}
          />
        </View>
      </View>
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    paddingBottom: 0,
    fontSize: theme.fontSizes.large,
    marginBottom: theme.space.l,
  },
  buttonContainer: {
    flexDirection: 'row',
    marginTop: 15,
  },
  titleContainer: {
    flexDirection: 'row',
  },
}));
export interface IChoosePreferenceComponentProps {
  onChoose: () => void;
}
export default ChoosePreferenceComponent;
