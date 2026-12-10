
sessionStorage.setItem("StartTime", new Date().toLocaleString('en', {timeZone: 'America/Santiago'}) );
DivLoadingState('main');
globalThis.RefreshIntervals_Ids = [];
globalThis.UrlBase =  "http://localhost"; 
globalThis.appModel =  new Model(); 
await globalThis.appModel.init();
globalThis.ThisApp= new AppSmartbox();

ThisApp.init();











