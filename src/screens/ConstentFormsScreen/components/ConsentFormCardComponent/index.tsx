import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { FormattedMessage } from 'components/FormattedMessage';
import { translate } from 'i18n';
import messages from '../../messages';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { format } from 'date-fns';
import FastImage from 'react-native-fast-image';

const ConsentFormCardComponent: React.FC<IConsentFormCardComponentProps> = ({
  item,
  onDownloadPress,
}) => {
  const theme = useTheme();

  const x = item.date_created.split(' ');

  let formattedDate =
    x.length > 0 ? new Date(`${x[0]}T${x[1]}.000Z`) : item.date_created;
  if (formattedDate instanceof Date && !isNaN(formattedDate))
    formattedDate = format(formattedDate, 'dd-MM-yy HH:mm:ss');

  return (
    <>
      <TouchableOpacity
        onPress={() => onDownloadPress()}
        style={{
          marginVertical: 10,
          backgroundColor: theme.colors.background,
          borderRadius: 10,
          padding: 10,
          shadowColor: '#000',
          shadowOffset: {
            width: 0,
            height: 1,
          },
          shadowOpacity: 0.2,
          shadowRadius: 1.41,
          elevation: 2,
        }}
        key={item.consent_form_id}>
        <TouchableOpacity
          onPress={() => onDownloadPress()}
          style={{
            position: 'absolute',
            right: theme.space.s,
            top: theme.space.s,
          }}>
          <MaterialIcons
            color={theme.colors.textColor}
            name={'file-download'}
            size={25}
          />
        </TouchableOpacity>
        <FormattedMessage
          style={{ padding: 4, fontWeight: '800', fontSize: 16 }}>
          {translate(messages.consentForm.scope, messages.consentForm.options)}
        </FormattedMessage>
        <FormattedMessage style={{ padding: 4, fontWeight: '600' }}>
          {item.form_name}
        </FormattedMessage>
        <FormattedMessage style={{ padding: 4 }}>
          {formattedDate}
        </FormattedMessage>
        {item.staff_signature && (
          <View
            style={{
              alignItems: 'center',
              width: '100%',
              backgroundColor: '#CBCBD4',
              borderRadius: 10,
              marginVertical: 10,
            }}>
            <FormattedMessage
              style={{
                padding: 4,
                fontWeight: '800',
                fontSize: 16,
                paddingVertical: 10,
              }}>
              {translate(
                messages.staffSignature.scope,
                messages.staffSignature.options,
              )}
            </FormattedMessage>
            <FastImage
              style={{ width: 150, height: 150 }}
              source={{ uri: item.staff_signature }}
              resizeMode={FastImage.resizeMode.cover}
            />
          </View>
        )}
        {item.client_signature && (
          <View
            style={{
              alignItems: 'center',
              width: '100%',
              backgroundColor: '#CBCBD4',
              borderRadius: 10,
              marginVertical: 10,
            }}>
            <FormattedMessage
              style={{
                padding: 4,
                fontWeight: '800',
                fontSize: 16,
                paddingVertical: 10,
              }}>
              {translate(
                messages.clientSignature.scope,
                messages.clientSignature.options,
              )}
            </FormattedMessage>
            <FastImage
              style={{ width: 150, height: 150 }}
              source={{ uri: item.client_signature }}
            />
          </View>
        )}
      </TouchableOpacity>
    </>
  );
};

export interface IConsentFormCardComponentProps {
  item: any;
  onDownloadPress: (client?: boolean) => void;
}
export default ConsentFormCardComponent;
