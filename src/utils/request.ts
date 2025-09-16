/**
 if (response.status === 204 || response.status === 205) {
   if (response.status >= 200 && response.status < 300) {
     * Parses the JSON returned by a network request
    */

import axios, {
  AxiosError,
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
} from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AxiosConfigs } from 'utils/constants';
import qs from 'qs';
import { Alert } from 'react-native';
import { mixpanel } from 'containers/App';

class MyRequest {
  request: AxiosInstance;

  constructor() {
    this.request = axios.create({
      baseURL: AxiosConfigs.BASE_URL,
      headers: {
        'user-agent': 'ClinicSoftwareMarketplace',
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
      },
    });

    /**
     * Handling Expired token
     */
    this.request.interceptors.response.use(
      async (res) => {
        if (res?.data?.error?.includes('Invalid token')) {
          //TODO: PERFORM LOGOUT
          await AsyncStorage.clear();
        }
        return res;
      },
      (err) => Promise.reject(err),
    );
  }

  /**
   *
   * @returns the current user Token
   */
  async getToken(): Promise<string> {
    const token = await AsyncStorage.getItem('@token');
    return token?.toString() || '';
  }
  /**
   * used to handle all Api Calls
   * @param action : backend action to be called
   * @param payload
   * @returns
   */
  async runAction(
    action: string,
    payload: any,
    isTokend = true,
    token?: string,
  ) {
    const data = {
      ...payload,
      action,
    };

    console.log('reques data: ', data);
    const config: any = {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'user-agent': 'ClinicSoftwareMarketplace',
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
      },
      data,
      body: JSON.stringify(data),
    };

    if (isTokend && token && config.headers) config.headers['Bearer'] = token;
    else if (config.headers && isTokend) {
      const savedToken = await this.getToken();
      config.headers['Bearer'] = savedToken;
    }

    mixpanel.track('apiCallSend', {
      params: { data, url: AxiosConfigs.BASE_URL, config },
      res: null,
    });

    const a = await fetch(AxiosConfigs.BASE_URL, config).then(async (res) => {
      let jsonRes;
      try {
        jsonRes = await res.json();
        mixpanel.track('apiCallSuccess', { params: data, res: jsonRes });
      } catch (e) {
        console.log('BIG ERROR IN ', data.action);
        console.log(e, 'error');
        mixpanel.track('apiCallError', {
          error: e,
          params: data,
        });
      }

      return {
        data: jsonRes,
      };
    });

    // console.log(a.data, 'dskljsdlksdlk');

    // const b = await this.request(config);
    // console.log(b.data.data, ' kjkjdfkjdfk');
    return a;
  }

  async get(url: string, query?: object) {
    const config: AxiosRequestConfig<any> = {
      method: 'get',
      url: url + qs.stringify(query),
      headers: {
        'user-agent': 'ClinicSoftwareMarketplace',
      },
    };

    if (config.headers) {
      const token = await this.getToken();
      config.headers['Bearer'] = token;
    }

    return this.request(config);
  }
}

const request = new MyRequest();
export default request;
