import { View, Text, TouchableOpacity } from 'react-native';
import React, { useEffect } from 'react';
import { FormattedMessage } from 'components/FormattedMessage';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchLocationsContainerSlice } from 'containers/SearchLocationsContainer/slice';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import useTheme from 'hooks/useTheme';
import { useLocationsContainerSlice } from 'containers/LocationsContainer/slice';
import { IMarketPlaceTagsList } from 'containers/LocationsContainer/slice/types';
import messages from './messages';

export default function SuggestionsBlock({
  inputValue,
  actionFunction,
}: {
  inputValue: string;
  actionFunction: (str: string) => void;
}) {
  const dispatch = useDispatch();

  const theme = useTheme();
  const styles = makeStyles();

  const {
    actions: SearchLocationsContainerActions,
    selectors: SearchLocationsContainerSelectors,
  } = useSearchLocationsContainerSlice();
  const {
    selectors: locationsContainerSelectors,
    actions: locationsContainerActions,
  } = useLocationsContainerSlice();

  useEffect(() => {
    dispatch(locationsContainerActions.getMarketPlaceTags({}));
  }, []);

  const marketPlaceTagsList = useSelector(
    locationsContainerSelectors.marketplaceTags,
  ) as IMarketPlaceTagsList;
  return (
    <View>
      {inputValue != '' &&
        marketPlaceTagsList.filter((tag) =>
          tag?.tag?.toLocaleLowerCase().includes(inputValue.toLowerCase()),
        ).length > 0 && (
          <FormattedMessage
            {...messages.suggestions}
            style={{
              fontWeight: 'bold',
              padding: theme.space.s,
            }}></FormattedMessage>
        )}
      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          overflow: 'hidden',
        }}>
        {inputValue != '' &&
          marketPlaceTagsList
            .filter((tag) =>
              tag?.tag?.toLocaleLowerCase().includes(inputValue.toLowerCase()),
            )
            .map((tag) => (
              <TouchableOpacity
                style={[styles.postCodeContainer]}
                key={tag.id}
                onPress={() => {
                  dispatch(
                    SearchLocationsContainerActions.setSearchText({
                      text: tag.tag || '',
                    }),
                  );
                  actionFunction(tag.tag || '');
                }}>
                <FormattedMessage>{tag.tag}</FormattedMessage>
              </TouchableOpacity>
            ))}
      </View>
    </View>
  );
}

const makeStyles = makeStyleSheet((theme) => ({
  input: {
    padding: theme.space.s,
    borderWidth: 1,
    borderColor: theme.colors.secondary,
    color: theme.colors.text?.primary,
    fontSize: theme.fontSizes.small,
    letterSpacing: 0.3,
  },
  title: {
    alignSelf: 'flex-start',
    paddingVertical: theme.space.m,
    fontSize: theme.fontSizes.medium,
    fontWeight: '500',
    color: theme.colors.primary,
  },
  error: {
    alignSelf: 'flex-start',
    marginVertical: theme.space.xxs,
    color: 'red',
  },
  postCodeContainer: {
    padding: theme.space.s,
    margin: theme.space.xxs,
    paddingVertical: theme.space.xxs,
    paddingHorizontal: theme.space.s,
    borderRadius: 50,
    borderColor: `${theme.colors.primary}80`,
    borderWidth: 1,
    backgroundColor: `${theme.colors.primary}20`,
  },
}));
