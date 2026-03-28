import { Institution } from '@/types/types';
import { fetchCachedTableData } from '@/utils/utils';
import React from 'react'
import TopColleges from '../universities-tabs/top-colleges';

export default async function AllTopColleges() {

    const stream = 'engineering'

    const topStream = `/api/universityyys
?fields[0]=title
&fields[1]=slug
&populate[ranking][fields][0]=stream
&populate[ranking][fields][1]=rank
&filters[ranking][stream][$eq]=${stream}
&filters[streams][slug][$eq]=${stream}
&filters[ranking][rank][$lt]=10
&filters[ranking][year][$notNull]=true
&pagination[page]=0
&pagination[pageSize]=10
&populate[logo][populate]=true
&populate[state][fields][0]=title
&populate[indian_city][fields][0]=title
&populate[fees][populate][feesSection][populate][stream]=true
&filters[section]=top-rank`;

    const response = await fetchCachedTableData(topStream);
    const data: Institution[] = response?.data || [];

    return <TopColleges data={data} />;
}
