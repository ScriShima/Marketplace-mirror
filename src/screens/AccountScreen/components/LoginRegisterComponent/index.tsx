import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import SignUpForm from 'screens/AccountScreen/components/SignUpForm';
import LoginForm from '../LoginForm';

const LoginRegisterComponent: React.FC<ILoginRegisterComponentProps> = ({
  referral_code,
  isSignUp: isSignUpProp,
}) => {
  const theme = useTheme();
  const styles = makeStyles();
  const [isSignUp, setIsSignUp] = useState<boolean>(isSignUpProp || false);
  return (
    <>
      {isSignUp ? (
        <SignUpForm
          referral_code={referral_code}
          onSignUpExit={() => {
            setIsSignUp(false);
          }}
        />
      ) : (
        <LoginForm
          onSignUpPress={() => {
            setIsSignUp(true);
          }}
        />
      )}
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export interface ILoginRegisterComponentProps {
  referral_code?: string;
  isSignUp?: boolean;
}
export default LoginRegisterComponent;
