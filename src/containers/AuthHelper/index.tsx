import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useAuthHelperSlice } from './slice';
import { IUser } from './slice/types';

const AuthHelperContainer: React.FC<IAuthHelperContainerProps> = (props) => {
  const { actions, selectors } = useAuthHelperSlice();
  const dispatch = useDispatch();
  const user = useSelector(selectors.user) as IUser;

  useEffect(() => {
    dispatch(actions.rehydrateToken({}));
    // dispatch(actions.singIn({ email: 'test1@test.com', password: '123456' }));
    // dispatch(
    //   actions.singIn({
    //     email: 'testing_daniel2@mailinator.com',
    //     password: 'testing_daniel2@mailinator.com',
    //   }),
    // );
    // dispatch(
    //   actions.singIn({
    //     email: 'anana@anana.com',
    //     password: '123456',
    //   }),
    // );
  }, []);

  return <></>;
};
export interface IAuthHelperContainerProps {}
export default AuthHelperContainer;
