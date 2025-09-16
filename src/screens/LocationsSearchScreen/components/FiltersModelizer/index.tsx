import React, { forwardRef, useRef, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { Modalize } from 'react-native-modalize';
import { translate } from 'i18n';
import messages from 'screens/LocationsSearchScreen/messages';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchLocationsContainerSlice } from 'containers/SearchLocationsContainer/slice';
import { useLocationsContainerSlice } from 'containers/LocationsContainer/slice';
import { FormattedMessage } from 'components/FormattedMessage';
import { useCombinedRefs } from 'utils/useCombinedRefs';
import { ActionButton } from 'components/ActionButton';
import ModalSelector from 'react-native-modal-selector';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { data } from './constants';
import { IOrderByTypes } from 'containers/SearchLocationsContainer/slice/types';
import {
  IPopularTreatement,
  IPopularTreatementList,
  IServicesSection,
  IServicesSectionsList,
} from 'containers/ServicesContainer/slice/types';
import { useServicesContainerSlice } from 'containers/ServicesContainer/slice';
import { useCurrencyContainerSlice } from 'containers/CurrencyContainer/slice';
import { ICurrency } from 'containers/CurrencyContainer/slice/types';
import Slider from '@react-native-community/slider';
import { ICONS_BASE_URL } from 'utils';

import Feather from 'react-native-vector-icons/Feather';
import AnimatedCheckbox from 'react-native-checkbox-reanimated';
import FastImage from 'react-native-fast-image';
import { options } from '@react-native-community/cli-platform-android/build/commands/buildAndroid';

export const FiltersModelizer = forwardRef(
  ({ actionFunction }: { actionFunction: () => void }, ref) => {
    const modalizeRef = useRef(null);
    const combinedRef = useCombinedRefs(ref, modalizeRef);

    const dispatch = useDispatch();

    const theme = useTheme();
    const styles = makeStyles();

    const {
      actions: SearchLocationsContainerActions,
      selectors: SearchLocationsContainerSelectors,
    } = useSearchLocationsContainerSlice();
    const { selectors: servicesContainerSelectors } =
      useServicesContainerSlice();

    const { selectors: locationsContainerSelectors } =
      useLocationsContainerSlice();
    const { selectors: currencyContainerSelectors } =
      useCurrencyContainerSlice();

    const orderBy = useSelector(
      SearchLocationsContainerSelectors.orderBy,
    ) as IOrderByTypes;
    const onlyOffers = useSelector(
      SearchLocationsContainerSelectors.onlyOffers,
    ) as boolean;

    const servicesSections = useSelector(
      servicesContainerSelectors.servicesSections,
    ) as IServicesSectionsList;

    const popularTreatements = useSelector(
      servicesContainerSelectors.popularTreatements,
    ) as IPopularTreatementList;
    const selectedPopularTreatement = useSelector(
      SearchLocationsContainerSelectors.selectedPopularTreatement,
    ) as IPopularTreatement;
    const selectedSection = useSelector(
      SearchLocationsContainerSelectors.selectedSection,
    ) as IServicesSection;
    const selectedSections = useSelector(
      SearchLocationsContainerSelectors.selectedSections,
    ) as IServicesSection[];

    const maxPrice = useSelector(
      SearchLocationsContainerSelectors.maxPrice,
    ) as number;
    const maxRating = useSelector(
      SearchLocationsContainerSelectors.maxRating,
    ) as number;
    const currency = useSelector(
      currencyContainerSelectors.currency,
    ) as ICurrency;

    const [close, setClose] = useState(false);

    return (
      <Modalize
        modalStyle={{ backgroundColor: theme.colors.background }}
        ref={combinedRef}
        snapPoint={500}
        modalTopOffset={100}
        HeaderComponent={
          <View
            style={{
              paddingVertical: 15,
            }}
          />
        }>
        <View>
          <View
            style={{
              flexDirection: 'row',
              paddingHorizontal: theme.space.s,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Feather name="percent" size={20} color={theme.colors.textColor} />
            <FormattedMessage
              style={{ flex: 1, paddingHorizontal: theme.space.s }}
              {...messages.onlyOffers}
            />
            <TouchableOpacity
              onPress={() => {
                dispatch(
                  SearchLocationsContainerActions.setOnlyOffers({
                    onlyOffers: !onlyOffers,
                  }),
                );
              }}
              style={{
                width: 50,
                height: 59,
                padding: theme.space.s,
                // backgroundColor: 'red',
              }}>
              <AnimatedCheckbox
                checked={onlyOffers}
                highlightColor={theme.colors.attention}
                checkmarkColor={theme.colors.background}
                boxOutlineColor={theme.colors.attention}
              />
            </TouchableOpacity>
          </View>
          <View
            style={{
              flexDirection: 'row',
              padding: theme.space.s,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <MaterialIcons
              name="swap-vert"
              size={20}
              color={theme.colors.textColor}
            />
            <FormattedMessage
              style={{ flex: 1, paddingHorizontal: theme.space.s }}
              {...messages.sort}
            />
            <ModalSelector
              overlayStyle={{
                backgroundColor: theme.colors.background,

                padding: 0,
                paddingTop: theme.insets.top,
                paddingBottom: theme.insets.top,
              }}
              optionContainerStyle={{
                padding: 0,
                backgroundColor: theme.colors.background,
              }}
              optionStyle={{
                borderBottomWidth: 0,
                backgroundColor: theme.colors.background,
              }}
              data={data}
              initValue={data.find((d) => d.key === orderBy)?.label}
              selectStyle={{ borderWidth: 0 }}
              style={{}}
              selectedItemTextStyle={{ color: theme.colors.primary }}
              initValueTextStyle={{ color: theme.colors.grayColor }}
              touchableStyle={{}}
              onChange={(option) => {
                dispatch(
                  SearchLocationsContainerActions.setOrderBy({
                    orderBy: option.key as IOrderByTypes,
                  }),
                );
              }}
            />
          </View>
          {/* <View
            style={{
              flexDirection: 'row',
              padding: theme.space.s,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <MaterialCommunityIcons
              name="format-list-checks"
              size={20}
              color={theme.colors.textColor}
            />
            <FormattedMessage
              style={{ flex: 1, paddingHorizontal: theme.space.s }}
              {...messages.treatement}
            />
            <ModalSelector
              overlayStyle={{
                backgroundColor: theme.colors.background,

                padding: 0,
                paddingTop: theme.insets.top,
                paddingBottom: theme.insets.top,
              }}
              optionContainerStyle={{
                padding: 0,
                backgroundColor: theme.colors.background,
              }}
              optionStyle={{
                borderBottomWidth: 0,
                backgroundColor: theme.colors.background,
              }}
              data={[
                {
                  key: 'any',
                  label: translate(
                    messages.anyTreatement.scope,
                    messages.anyTreatement.options,
                  ),
                },
              ].concat(
                popularTreatements.map((treatement) => ({
                  key: treatement.tag,
                  label: treatement.tag,
                })),
              )}
              initValue={
                selectedPopularTreatement
                  ? selectedPopularTreatement.tag
                  : translate(
                      messages.anyTreatement.scope,
                      messages.anyTreatement.options,
                    )
              }
              selectStyle={{ borderWidth: 0 }}
              style={{}}
              selectedItemTextStyle={{ color: theme.colors.primary }}
              initValueTextStyle={{ color: theme.colors.grayColor }}
              touchableStyle={{}}
              onChange={(option) => {
                option.key == 'any'
                  ? dispatch(
                      SearchLocationsContainerActions.setSelectedPopularTreatment(
                        {
                          popularTreatement: null,
                        },
                      ),
                    )
                  : dispatch(
                      SearchLocationsContainerActions.setSelectedPopularTreatment(
                        {
                          popularTreatement: popularTreatements.find(
                            (t) => t.tag == option.key,
                          ),
                        },
                      ),
                    );
              }}
            />
          </View> */}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              padding: theme.space.s,

              alignItems: 'center',
            }}>
            <AntDesign name="tago" size={20} color={theme.colors.textColor} />
            <FormattedMessage
              style={{ flex: 1, paddingHorizontal: theme.space.s }}
              {...messages.servicesSection}
            />
            <ModalSelector
              overlayStyle={{
                backgroundColor: theme.colors.background,

                padding: 0,
                paddingTop: theme.insets.top,
                paddingBottom: theme.insets.top,
              }}
              closeOnChange={close}
              optionContainerStyle={{
                padding: 0,
                backgroundColor: theme.colors.background,
              }}
              optionStyle={{
                borderBottomWidth: 0,
                backgroundColor: theme.colors.background,
              }}
              data={[
                {
                  key: 'any',
                  label: translate(
                    messages.anySection.scope,
                    messages.anySection.options,
                  ),
                },
              ].concat(
                servicesSections.map((section) => ({
                  key: section.id || '',
                  label: section.title || '',
                  component: (
                    <View
                      style={{
                        flexDirection: 'row',
                        // justifyContent: 'center',
                        backgroundColor: '#' + (section.bgcolor || '000'),
                        alignItems: 'center',
                        paddingHorizontal: theme.space.s,
                        paddingVertical: theme.space.xs,
                        minHeight: 46,
                      }}>
                      <View
                        style={{
                          width: 30,
                          height: 30,
                          marginRight: theme.space.s,
                        }}>
                        <AnimatedCheckbox
                          checked={selectedSections
                            ?.map((item) => item.id)
                            ?.includes(section.id)}
                          highlightColor={theme.colors.attention}
                          checkmarkColor={theme.colors.background}
                          boxOutlineColor={theme.colors.attention}
                        />
                      </View>

                      <FastImage
                        style={{ width: 30, height: 30 }}
                        source={{
                          uri: `${section?.icon_url}`.includes('https')
                            ? section?.icon_url
                            : `${ICONS_BASE_URL}${section?.icon_url}`,
                        }}
                      />
                      <FormattedMessage
                        style={[
                          {
                            paddingHorizontal: theme.space.s,
                            color: theme.colors.background,
                          },
                        ]}>
                        {section.title || ''}
                      </FormattedMessage>
                    </View>
                  ),
                })),
              )}
              initValue={
                !!selectedSections?.length
                  ? selectedSections.map((item) => item.title).join(', ')
                  : translate(
                      messages.anySection.scope,
                      messages.anySection.options,
                    )
              }
              selectStyle={{ borderWidth: 0 }}
              style={{
                backgroundColor: theme.colors.background,
                borderWidth: 0,
              }}
              selectedItemTextStyle={{ color: theme.colors.primary }}
              initValueTextStyle={{
                color: theme.colors.grayColor,
                maxWidth: 150,
                textAlignVertical: 'top',
              }}
              touchableStyle={{}}
              onChange={(option) => {
                if (option.key === 'any') {
                  dispatch(
                    SearchLocationsContainerActions.setSelectedServicesSection({
                      selectedSection: null,
                      refresh: true,
                    }),
                  );
                  setClose(true);
                } else {
                  dispatch(
                    SearchLocationsContainerActions.setSelectedServicesSection({
                      selectedSection: servicesSections.find(
                        (t) => t.id == option.key,
                      ),
                    }),
                  );
                  setClose(false);
                }
              }}
            />
          </View>

          <View
            style={{
              flexDirection: 'row',
              padding: theme.space.s,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <MaterialIcons
              name="attach-money"
              size={20}
              color={theme.colors.textColor}
            />
            <FormattedMessage
              style={{ flex: 1, paddingHorizontal: theme.space.s }}
              {...messages.maxPrice}
            />
            <View>
              <View>
                {maxPrice == 1000 ? (
                  <FormattedMessage
                    style={{
                      alignSelf: 'flex-end',
                      color: theme.colors.grayColor,
                    }}
                    {...messages.anyPrice}></FormattedMessage>
                ) : (
                  <FormattedMessage
                    style={{
                      alignSelf: 'flex-end',
                      color: theme.colors.grayColor,
                    }}>
                    {currency.prefix}
                    {maxPrice}
                    {currency.suffix}
                  </FormattedMessage>
                )}
              </View>
              <Slider
                style={{ width: 200, height: 35 }}
                minimumValue={0}
                maximumValue={1}
                minimumTrackTintColor={theme.colors.primary}
                maximumTrackTintColor="grey"
                thumbTintColor={theme.colors.primary}
                value={maxPrice / 1000}
                onSlidingComplete={(p) => {
                  dispatch(
                    SearchLocationsContainerActions.setmaxPrice({
                      maxPrice: Math.max(
                        10,
                        Math.floor(p * 1000) - (Math.floor(p * 1000) % 50),
                      ),
                    }),
                  );
                }}
              />
            </View>
          </View>
          <View
            style={{
              flexDirection: 'row',
              padding: theme.space.s,
              justifyContent: 'center',
              alignItems: 'flex-end',
            }}>
            <AntDesign name="staro" size={20} color={theme.colors.textColor} />
            <FormattedMessage
              style={{ flex: 1, paddingHorizontal: theme.space.s }}
              {...messages.minrating}
            />
            <View>
              {maxRating == 0 && (
                <FormattedMessage
                  style={{
                    alignSelf: 'flex-end',
                    color: theme.colors.grayColor,
                  }}
                  {...messages.anyRating}></FormattedMessage>
              )}
              <View style={{ flexDirection: 'row' }}>
                {[...Array(5)].map(
                  (
                    _,
                    index, //location.rating is number of stars
                  ) => (
                    <TouchableOpacity
                      key={index}
                      onPress={() => {
                        dispatch(
                          SearchLocationsContainerActions.setMaxRating({
                            maxRating: index,
                          }),
                        );
                      }}>
                      <AntDesign
                        name="star"
                        size={20}
                        color={
                          index <= maxRating
                            ? '#FDCC0D'
                            : theme.colors.grayColor
                        }
                        style={{ marginHorizontal: theme.space.xxs }}
                      />
                    </TouchableOpacity>
                  ),
                )}
              </View>
            </View>
          </View>
          <View style={{ flex: 1 }}>
            <Text></Text>
          </View>
          <View style={{ paddingHorizontal: theme.space.xxl }}>
            <ActionButton title="Apply" onPress={actionFunction} />
          </View>
        </View>
      </Modalize>
    );
  },
);

const makeStyles = makeStyleSheet((theme) => ({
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
  header: {
    paddingVertical: 15,
    marginHorizontal: 15,
    borderBottomColor: '#eee',
    borderBottomWidth: 1,
  },
}));

export default FiltersModelizer;
