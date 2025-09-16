import { View, Text } from 'react-native';
import React from 'react';
import Pdf from 'react-native-pdf';
import useTheme from 'hooks/useTheme';

const PdfScreen = ({ dataPdfFile }: { dataPdfFile: string }) => {
  const theme = useTheme();

  return (
    <Pdf
      trustAllCerts={false}
      source={{ uri: dataPdfFile }}
      onLoadComplete={(numberOfPages, filePath) => {
        console.log(`Number of pages: ${numberOfPages}`);
      }}
      onPageChanged={(page, numberOfPages) => {
        console.log(`Current page: ${page}`);
      }}
      onError={(error) => {
        console.log(error);
      }}
      onPressLink={(uri) => {
        console.log(`Link pressed: ${uri}`);
      }}
      style={{
        height: theme.dimensions.height,
        width: theme.dimensions.width,
      }}
    />
  );
};

export default PdfScreen;
