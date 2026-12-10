class RegistroDiarioTableRow {

    constructor( Registro , Unidad) {
       let  Columns = Object.keys(Registro);
        Columns.forEach(col => {
            switch(col)
            {
                case 'unidad_id':
                    break;
                case 'Id':
                    break;
                case 'CAUDAL':
                    this[col] = this.ConvertirLitros(Registro[col] , Unidad) + 'L';
                    break;
                case 'VOLUMEN':
                    this[col] = this.ConvertirLitros(Registro[col] , Unidad) + 'L';
                    break;
                default:
                this[col] = Registro[col];
            }
            
        });

    }
        
        ConvertirLitros( Caudal ,unidad ) {
                switch ( unidad.id_unidadTipo ) {
                case '2': //SIRECOR7600
                    return Caudal;
                   
                case '3': // milesight
                   return unidad.FactorFlujometro != null ? (Math.round(Caudal*unidad.FactorFlujometro)) : (Caudal +'(Pulsos)')
                   
                default:
                    return '';
                }
                    
        }



}