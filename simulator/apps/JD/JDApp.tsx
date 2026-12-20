import CommerceApp from './CommerceView';
import {useJDStore} from './state';
export default function JDApp(){return <CommerceApp appId="jd" pdd={false} store={useJDStore}/>;}
