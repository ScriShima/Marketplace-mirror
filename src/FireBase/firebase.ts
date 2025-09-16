import firebase from '@react-native-firebase/app';
import { Platform } from 'react-native';

const firebaseConfig = {
  apiKey: 'AIzaSyDqi4YLV4xXVMuOc-4ACmniHtAT2hp07gM',
  authDomain: 'cs-bk-cs.firebaseapp.com',
  databaseURL: 'https://cs-bk-cs.firebaseio.com',
  projectId: 'cs-bk-cs',
  storageBucket: 'cs-bk-cs.appspot.com',
  messagingSenderId: '298030132448',
  appId:
    Platform.OS === 'ios'
      ? '1:298030132448:ios:ec59f3f374eb6b46a07485'
      : '1:298030132448:android:b3981b8a63210d60a07485',
  measurementId: 'G-28M046WVJ0',
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

export { firebase };
