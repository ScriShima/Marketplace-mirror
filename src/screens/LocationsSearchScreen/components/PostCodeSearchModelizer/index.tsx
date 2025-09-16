import React, { forwardRef, useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { TextInput } from 'react-native-gesture-handler';
import { Modalize } from 'react-native-modalize';
import { translate } from 'i18n';
import messages from 'screens/LocationsSearchScreen/messages';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchLocationsContainerSlice } from 'containers/SearchLocationsContainer/slice';
import { useLocationsContainerSlice } from 'containers/LocationsContainer/slice';
import { FormattedMessage } from 'components/FormattedMessage';
import { useCombinedRefs } from 'utils/useCombinedRefs';
import { usePostCodeContainerSlice } from 'containers/PostCodeContainer/slice';
import {
  IPostCodeContainerStateLoading,
  IPostcodeRespnse,
} from 'containers/PostCodeContainer/slice/types';

export const PostCodeSearchModelizer = forwardRef(
  ({ actionFunction }: { actionFunction: () => void }, ref) => {
    const modalizeRef = useRef(null);
    const combinedRef = useCombinedRefs(ref, modalizeRef);

    const dispatch = useDispatch();

    const theme = useTheme();
    const styles = makeStyles();

    const { actions: SearchLocationsContainerActions } =
      useSearchLocationsContainerSlice();

    const {
      actions: postCodeContainerActions,
      selectors: postCodeContainerSelectors,
    } = usePostCodeContainerSlice();

    const { addresses, postcodes } = useSelector(
      postCodeContainerSelectors.postCodesresponse,
    ) as IPostcodeRespnse;

    const loading = useSelector(
      postCodeContainerSelectors.loading,
    ) as IPostCodeContainerStateLoading;

    const [PostCodeSearchText, setPostCodeSearchText] = useState<string>('');

    return (
      <Modalize
        modalStyle={{ backgroundColor: theme.colors.background }}
        ref={combinedRef}
        HeaderComponent={
          <View
            style={{
              paddingVertical: 15,
              marginHorizontal: 15,
              borderBottomColor: '#eee',
              borderBottomWidth: 1,
            }}>
            <TextInput
              placeholder={translate(
                messages.typePostcode.scope,
                messages.typePostcode.options,
              )}
              style={{
                paddingVertical: theme.space.s,
                color: theme.colors.textColor,
              }}
              onChangeText={(text) => {
                setPostCodeSearchText(text);
                dispatch(
                  postCodeContainerActions.getPostCodes({ search: text }),
                );
              }}
            />
          </View>
        }>
        <View>
          {loading.posCodes && (
            <FormattedMessage style={{ padding: theme.space.s }}>
              <FormattedMessage {...messages.searching} />
              ...
            </FormattedMessage>
          )}
          {postcodes.length == 0 &&
            addresses.length == 0 &&
            !loading.posCodes &&
            PostCodeSearchText != '' && (
              <FormattedMessage
                style={{ padding: theme.space.s }}
                {...messages.noResults}
              />
            )}
          {postcodes.length == 0 ? (
            <>
              {addresses.map((address) => (
                <TouchableOpacity
                  style={styles.postCodeContainer}
                  key={address.address}
                  onPress={() => {
                    dispatch(
                      SearchLocationsContainerActions.setSelectedPostCode({
                        selectedPostCode: address.address,
                      }),
                    );
                    actionFunction();
                  }}>
                  <FormattedMessage>{address.address}</FormattedMessage>
                </TouchableOpacity>
              ))}
            </>
          ) : (
            <>
              {postcodes.map((postcode) => (
                <TouchableOpacity
                  style={styles.postCodeContainer}
                  key={postcode.post_code}
                  onPress={() => {
                    dispatch(
                      SearchLocationsContainerActions.setSelectedPostCode({
                        selectedPostCode: postcode.post_code,
                      }),
                    );
                    actionFunction();
                  }}>
                  <FormattedMessage>{postcode.post_code}</FormattedMessage>
                </TouchableOpacity>
              ))}
            </>
          )}
        </View>
      </Modalize>
    );
  },
);

const makeStyles = makeStyleSheet((theme) => ({
  postCodeContainer: {
    padding: theme.space.s,
  },
  header: {
    paddingVertical: 15,
    marginHorizontal: 15,
    borderBottomColor: '#eee',
    borderBottomWidth: 1,
  },
}));

export default PostCodeSearchModelizer;
