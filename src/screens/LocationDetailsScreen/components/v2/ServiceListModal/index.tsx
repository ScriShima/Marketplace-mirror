import React, { memo, useState } from 'react';
import { IServiceComponentProps } from '../../ServiceComponent';
import { Modalize } from 'react-native-modalize';
import { FormattedMessage } from 'components/FormattedMessage';
const ServiceModalComponent: React.FC<IServiceComponentProps> = ({
  isOpen,
  service,
  last,
  onRemoveService,
  onAddService,
}) => {
  return (
    <Modalize>
      <FormattedMessage>TEXT</FormattedMessage>
    </Modalize>
  );
};

export default ServiceModalComponent;
