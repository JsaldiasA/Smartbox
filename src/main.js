
sessionStorage.setItem("StartTime", new Date().toLocaleString('en', {timeZone: 'America/Santiago'}) );
DivLoadingState('main');
globalThis.RefreshIntervals_Ids = [];
globalThis.UrlBase =  "http://localhost"; 
globalThis.appModel =  new Model(); 
await globalThis.appModel.init();
globalThis.ThisApp= new AppSmartbox();

ThisApp.init();




// test http://localhost/get.php?name=863427045224574:[h]38V0C0S26Vt100






