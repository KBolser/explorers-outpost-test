
const outpostTesting=new URLSearchParams(location.search).get('creator-test')==='1';
const outpostSession={getItem(k){return sessionStorage.getItem((outpostTesting?'test:':'guest:')+k)},setItem(k,v){sessionStorage.setItem((outpostTesting?'test:':'guest:')+k,v)}};
