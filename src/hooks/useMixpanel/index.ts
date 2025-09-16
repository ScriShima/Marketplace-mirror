import { mixpanel } from 'containers/App';
import { useIsMount } from 'hooks/useIsMount';
import { useRef, useEffect } from 'react';

type useMixpanelType = {
  onMount?: boolean;
  loading: boolean;
  error: any;
  mixpanelErrorFunction: () => void;
  mixpanelSuccesFunction: (actionData?: any) => void;
  actionData?: any;
};

export const useMixpanel = ({
  onMount = false,
  loading,
  error,
  mixpanelErrorFunction,
  mixpanelSuccesFunction,
  actionData = undefined,
}: useMixpanelType) => {
  let isMount = false;
  if (!onMount) {
    isMount = useIsMount();
  }

  useEffect(() => {
    if (!loading && !isMount) {
      if (actionData !== undefined && !actionData) return;

      if (!error) {
        mixpanelSuccesFunction(actionData);
      } else {
        mixpanelErrorFunction();
      }
    }
  }, [loading, actionData]);

  return actionData;
};
