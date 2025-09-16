import { View, Text } from 'react-native';
import React from 'react';
import countries from '../assets/country-by-flag.json';

export default function getCountryEmoji(dialCode: string) {
  const foundEmoji = countries.find(
    (country) => country.dial_code === '+' + dialCode,
  );
  if (foundEmoji) {
    return foundEmoji.emoji;
  } else return '🏴󠁧󠁢󠁥󠁮󠁧󠁿';
}
