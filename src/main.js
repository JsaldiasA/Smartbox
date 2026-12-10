
sessionStorage.setItem("StartTime", new Date().toLocaleString('en', {timeZone: 'America/Santiago'}) );
DivLoadingState('main');
globalThis.RefreshIntervals_Ids = [];
globalThis.UrlBase =  "http://170.239.87.82:2280"; // test http://170.239.87.82:2280
globalThis.appModel =  new Model(); 
await globalThis.appModel.init();
globalThis.ThisApp= new AppSmartbox();

ThisApp.init();











