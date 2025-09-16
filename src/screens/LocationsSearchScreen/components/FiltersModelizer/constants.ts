import { translate } from 'i18n';
import messages from 'screens/LocationsSearchScreen/messages';

export const data = [
  {
    key: 'any',
    label: translate(messages.AnyOrder.scope, messages.AnyOrder.options),
  },
  {
    key: 'newest',
    label: translate(messages.Newest.scope, messages.Newest.options),
  },
  {
    key: 'recommended',
    label: translate(messages.Recommended.scope, messages.Recommended.options),
  },
  {
    key: 'popularity',
    label: translate(messages.Popularity.scope, messages.Popularity.options),
  },
  {
    key: 'rating',
    label: translate(
      messages.HighestRating.scope,
      messages.HighestRating.options,
    ),
  },
  {
    key: 'price_desc',
    label: translate(
      messages.HighestPrice.scope,
      messages.HighestPrice.options,
    ),
  },
  {
    key: 'price_asc',
    label: translate(messages.LowestPrice.scope, messages.LowestPrice.options),
  },
  {
    key: 'discounts',
    label: translate(messages.Discounts.scope, messages.Discounts.options),
  },
];
