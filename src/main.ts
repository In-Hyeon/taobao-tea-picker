// 자리표시: 페이지 세션이 교체한다.
import data from '../data/teas.json';
import type { Tea } from './types.ts';

const teas = data as Tea[];
document.querySelector('#app')!.textContent = `등록된 차 ${teas.length}개`;
