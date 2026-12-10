class CuartelesTableRow {

    constructor( unidadApi) {
        this.unidad = unidadApi;
    }


        FieldActivityNocolor(  ) {

            var pastDate = new Date( this.unidad.UltimaActualizacion );
            var now = new Date(new Date().toLocaleString('en', {timeZone: 'America/Santiago'}))

            var minutesAgo = Math.floor((now - pastDate) / 60000) ;// 15 min mas que agregea la base de datos a la tabla unidades_lastortolas, se desconoce el porque.

            if( minutesAgo < 60 )
            {
                return minutesAgo.toString() + ' min';
            }
            else
            {
                var hoursAgo = Math.floor((now - pastDate) / 3600000);

                if( hoursAgo < 24 )
                {
                    return hoursAgo.toString() + ' Horas';
                }
                else
                {
                    var DaysAgo = Math.floor((now - pastDate) / (3600000*24));

                    return DaysAgo.toString() + ' Dias';
                }
            }	
        
        }

        FieldActivity( ) {

            var pastDate = new Date( this.unidad.UltimaActualizacion );
            var now = new Date(new Date().toLocaleString('en', {timeZone: 'America/Santiago'}))

            var minutesAgo = Math.floor((now - pastDate) / 60000) ;// 15 min mas que agregea la base de datos a la tabla unidades_lastortolas, se desconoce el porque.

            if( minutesAgo < 60 )
            {
                return '<a style="color: green;">' +minutesAgo.toString() + ' min</a>';
            }
            else
            {
                var hoursAgo = Math.floor((now - pastDate) / 3600000);

                if( hoursAgo < 24 )
                {
                    return '<a style="color: red;">' +hoursAgo.toString() + ' Horas</a>';
                }
                else
                {
                    var DaysAgo = Math.floor((now - pastDate) / (3600000*24));

                    return '<a style="color: red;">' +DaysAgo.toString() + ' Dias</a>';
                }
            }	
        
        }

        FieldFecha( ) {
            
            var pastDate = new Date( this.unidad.UltimaActualizacion );
            var now = new Date(new Date().toLocaleString('en', {timeZone: 'America/Santiago'}))

            var hoursAgo = Math.floor((now - pastDate) / 3600000);
            var DaysAgo = Math.floor((now - pastDate) / (3600000*24));
            var weeksAgo = Math.floor((now - pastDate) / (3600000*24*7));
            var monthsAgo = Math.floor((now - pastDate) / (3600000*24*30));

            switch (true) {

                case  hoursAgo < 24:
                    return hoursAgo == 1 ? hoursAgo.toString() + ' Hora' : +hoursAgo.toString() + ' Horas';

                case DaysAgo < 7:
                    return DaysAgo == 1 ? DaysAgo.toString() + ' Dia' :DaysAgo.toString() + ' Dias';
                    
                case weeksAgo < 10:
                    return weeksAgo == 1 ? weeksAgo.toString() + ' Semana' :weeksAgo.toString() + ' Semanas';
                    
                default:
                    return monthsAgo == 1 ? monthsAgo.toString() + ' Mes' :monthsAgo.toString() + ' Meses';
                }
        
        }


        FieldEstado( ) {

            if(this.unidad.Sincronizando == '1') {
                return "Sincronizando";
            }

            switch (this.unidad.Estado) {
                case 'ON':
                case '1':
                    return  '<div class="bg-danger text-white">ON</div>' ;
                
                case '0':
                    return  'OFF';
                case null:
                case '':
                    return  '<i class="bi bi-arrow-clockwise text-success fs-3"></i>';
            
                default:
                    
                    return this.unidad.Estado;
            }

        }

        FieldEstado2( ) {

            if(this.unidad.Sincronizando == '1') {
                return "Sincronizando";
            }

            switch (this.unidad.Estado2) {
                case 'ON':
                case '1':
                    return  '<div class="bg-danger text-white">ON</div>' ;
                
                case '0':
                    return  'OFF';
                case null:
                case '':
                    return  '<i class="bi bi-arrow-clockwise text-success fs-3"></i>';
            
                default:
                    
                    return this.unidad.Estado2;
            }

        }
        
        FieldCaudal(  ) {
            let Caudal;
            if(this.unidad) {
                
                switch ( this.unidad.id_unidadTipo ) {
                case '2': //SIRECOR7600
                    Caudal = this.unidad.Caudal;
                    break;
                case '3': // milesight
                    Caudal = this.unidad.FactorFlujometro != null ? (Math.round(this.unidad.Caudal*this.unidad.FactorFlujometro)) : (this.unidad.Caudal +'(Pulsos)')
                    break;
                default:
                    // Code to execute if expression matches no cases
                    return '';
                }
            }
            else return '';
            

            if ( this.unidad.Estado == 'ON') {

                if( Caudal == '999' ||  (Caudal > 140) )
                    {return  ` <div class="bg-danger text-white">Mayor a 140! (${Caudal})</div>  `;}
                else if( Caudal == '-999' || (Caudal < 5))
                    {return  ` <div class="bg-danger text-white">Menor a 5! (${Caudal})</div>  `;}
                else { return Caudal;}

            } else {
                if(  Caudal != 0 && Caudal != '' && Caudal != null ) {
                    return  ' <div class="bg-danger text-white">  Flujo con VOFF <i class="bi bi-exclamation-triangle"></i></div>  ';
                }
                else { return Caudal;}	
            }
                
        }

        FieldBattery(  ) {
            
                    var ImgUrl;
                    let levelParsed = parseInt(this.unidad.BatNivel);

                    switch (true) {

                    case levelParsed < 101 && levelParsed >= 80:
                        // Code to execute if expression === value1
                        ImgUrl = 'src/Views/Resources/BatFull.jpg';
                        break;
                    case levelParsed < 80 && levelParsed >= 30:
                        // Code to execute if expression === value2
                        ImgUrl ='src/Views/Resources/BatMedio.jpg';
                        break;
                    case levelParsed < 30 && levelParsed >= 10:
                        // Code to execute if expression === value2
                        ImgUrl= 'src/Views/Resources/BatBajo.jpg'; 
                        break;
                    case levelParsed < 10 && levelParsed >= 1:
                    // Code to execute if expression === value2
                        ImgUrl = 'src/Views/Resources/BatEmpty.jpg'; 
                        break;
                    default:
                        // Code to execute if expression matches no cases
                        return 'NULL';
                    }

                    return '<div  class="d-inline" >'+this.unidad.BatNivel+'%</div><img  src="'+ImgUrl+'" width="30" height="20">';
        }

        FieldVolumen(  ) {
            if(this.unidad) {

                let Volumen; 
                switch ( this.unidad.id_unidadTipo ) {
                case '2': //SIRECOR7600
                    Volumen = this.unidad.Volumen;
                    break;
                case '3': // milesight
                    Volumen = this.unidad.FactorFlujometro != null ? (Math.round(this.unidad.Volumen*this.unidad.FactorFlujometro)) : (this.unidad.Volumen +'(Pulsos)');
                    break;
                default:
                    // Code to execute if expression matches no cases
                    return '';
                }

                return	(this.unidad.VolMax && (this.unidad.Estado == '1' || this.unidad.Estado == 'ON' ) ) ? ( Volumen + `<div class="text-danger">Max: ${ this.unidad.VolMax }</div>` ) : Volumen;
            }
            else return '';
        }

        FieldSignal(  ) {
	  
	  		var ImgUrl;
			let SignalLevel = parseInt(this.unidad.Senal);

			if( FieldActivity(this.unidad.UltimaActualizacion).includes("Dias") )
			{
				return '<i class="bi bi-wifi-off text-danger fs-3"></i>';
			}

			if( this.unidad.id_unidadTipo == 2 || this.unidad.id_unidadTipo == 1 ) // Sirecor7600 Estanque7600
			{
				switch (true) {
				
				case SignalLevel < 32 && SignalLevel >= 26:
					
					return '<i class="bi bi-reception-4 text-success fs-3"></i>';

				case SignalLevel < 26 && SignalLevel >= 21:
					
					return '<i class="bi bi-reception-3 text-success fs-3"></i>';
				
				case SignalLevel < 21 && SignalLevel >= 16:
			
					return '<i class="bi bi-reception-2 text-warning fs-3"></i>'; 
				
				case SignalLevel < 16 :
				
					return  '<i class="bi bi-reception-1 text-danger fs-3"></i>'; 
				
				default:
					// Code to execute if expression matches no cases
					return 'NULL';
				}
			}

			if( this.unidad.id_unidadTipo == 3) // milesight
			{
				switch (true) {
				
				case  SignalLevel >= -70:
					
					return '<i class="bi bi-reception-4 text-success fs-3"></i>';

				case SignalLevel < -70 && SignalLevel >= -90:
					
					return '<i class="bi bi-reception-3 text-success fs-3"></i>';
				
				case SignalLevel < -90 && SignalLevel >= -105:
			
					return '<i class="bi bi-reception-2 text-warning fs-3"></i>'; 
				
				case SignalLevel < -105 :
				
					return  '<i class="bi bi-reception-1 text-danger fs-3"></i>'; 
				
				default:
					// Code to execute if expression matches no cases
					return 'NULL';
				}
			}

			if( this.unidad.id_unidadTipo == 6) // ESP8266 devices
			{
				switch (true) {
				
				case  SignalLevel >= -50:
					
					return '<i class="bi bi-reception-4 text-success fs-3"></i>';

				case SignalLevel < -50 && SignalLevel >= -67:
					
					return '<i class="bi bi-reception-3 text-success fs-3"></i>';
				
				case SignalLevel < -67 && SignalLevel >= -75:
			
					return '<i class="bi bi-reception-2 text-warning fs-3"></i>'; 
				
				case SignalLevel < -75 :
				
					return  '<i class="bi bi-reception-1 text-danger fs-3"></i>'; 
				
				default:
					// Code to execute if expression matches no cases
					return 'NULL';
				}
			}


        }


}