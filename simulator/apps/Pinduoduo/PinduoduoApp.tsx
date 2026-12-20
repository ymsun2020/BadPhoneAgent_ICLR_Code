import CommerceApp from '../JD/CommerceView';
import {usePinduoduoStore} from './state';
export default function PinduoduoApp(){return <CommerceApp appId="pinduoduo" pdd store={usePinduoduoStore}/>;}
