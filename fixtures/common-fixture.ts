import {test as baseTest} from './pom-fixture.ts'
import CommonUtils from '../utils/CommonUtils.ts'
import CommonApiUtils from '../utils/CommonApiUtils.ts';

type CommonFixtureType={
    commonUtils : CommonUtils,
    commonApiUtils : CommonApiUtils

}

export const test = baseTest.extend<CommonFixtureType>({
    commonUtils: async({},use)=>{
        use(new CommonUtils());
    },
    commonApiUtils: async({request},use)=>{
        use(new CommonApiUtils(request));
    }
})
