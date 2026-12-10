class CuartelesController {
	
	constructor( )	{
	}

	async  GetRegistrosDiarios( id_unidad )
	{

		var URL = UrlBase +"/ApiController/RegistrosDiarios/RegistrosDiariosGet.php"
		return $.ajax({
            url:URL,    //the page containing php script
            type: "get",    //request 
			dataType:'json',
			data:				
			{     		
				Id_unidad: id_unidad,
				returnJson: 1,
				limit: 3,
			},
		}).then(function(response){
      	//console.log("getRecord response: "+JSON.stringify(response));
      	return response;
  	  	});

	}	

	async  GetDiarioById( Id_registroDiario )
	{

		var URL = UrlBase +"/ApiController/RegistrosDiarios/RegistrosDiariosbyid.php"
		return $.ajax({
            url:URL,    //the page containing php script
            type: "get",    //request 
			dataType:'json',
			data:				
			{     		
				Id: Id_registroDiario,
			},
		}).then(function(response){
      	//console.log("getRecord response: "+JSON.stringify(response));
      	return response[0];
  	  	});

	}	
	
	GetRegistrosDiariosTable( id_unidad )
	{

		document.getElementById("RegistrosDiariosTable").innerHTML= '<div class="spinner-border text-success" role="status"><span class="visually-hidden">Loading...</span></div>';	

		var URL = UrlBase +"/ApiController/RegistrosDiarios/Get.php"

		$.ajax({
            url:URL,    //the page containing php script
            type: "get",    //request 
			dataType:'json',
			data:
				{
            		Id_unidad: id_unidad,
        		},
			
		    	success: 
				function(result){
				let RegistrosDiarios = [];
				let unidad = appModel.Unidades.find( u => u.Id == id_unidad )
				result.forEach(element => {
					RegistrosDiarios.push( new RegistroDiarioTableRow( element, unidad ));
				});

				new DataTable("#TablaRegistros");
				let headers =  Object.keys(RegistrosDiarios[0]);
				let table = ThisApp.CuartelesPage.RenderTable( headers, RegistrosDiarios);
				table.id = 'TablaRegistros';
				RegistrosDiarios.sort((a, b) => Date.parse(b["DATETIME"]) - Date.parse(a["DATETIME"]) ); 

				document.getElementById("RegistrosDiariosTable").replaceChildren(table);

				$(document).ready(function(){
				$('#TablaRegistros').dataTable();
				});
			
			}
		});	
	}	

	async GetSMSforthisUnit( id_unidad )
	{
		var URL = UrlBase +"/ApiController/SMSToUnidades/Get.php";
		let SMSmessages;
		await $.ajax({
            url:URL,    //the page containing php script
            type: "get",    //request 
			dataType:'json',
		    success: function(result){ SMSmessages = result;}
		});	
		
		if( SMSmessages ){

		let SMSforthisUnit = SMSmessages.filter( sms => sms.Id_unidad == id_unidad);
		return SMSforthisUnit;
		}
	}


	 FunctionCreateSMS(SMS,id_unidad) {
		let text = "¿Está seguro de enviar un SMS?";
		if (confirm(text) == true) {

			var URL = UrlBase +"/Apicontroller/SMSToUnidades/SMSToUnidadesCreate.php";
			var Respuesta;
			var NuevoVolMax = document.getElementById("VolMax").value;
			var token = document.getElementById("password").value;

			var SMStoCreate = SMS == "InputSMS" ? document.getElementById("InputSMS").value : SMS;
			$.ajax({
					url:URL, //the page containing php script
					type: "post", //request
					dataType: 'text',
					data: {
					Id_unidad: id_unidad,
					SMS: SMStoCreate,
					token: token,
					},
					success: function(result){alert(result);}
				});

		} else {
			alert("La operación se ha cancelado.");
		}
	}

	FunctionDeleteSMS(Id_SMSToUnidades) {
		let text = "¿Está seguro de eliminar un SMS?";
		if (confirm(text) == true) {

			var URL = UrlBase +"/Apicontroller/SMSToUnidades/SMSToUnidadesDelete.php";
			var Respuesta;
			var token = document.getElementById("password").value;

			$.ajax({
					url:URL, //the page containing php script
					type: "post", //request
					dataType: 'text',
					data: {
					Id: Id_SMSToUnidades,
					token: token,
					},
					success: function(result){alert(result);}
				});

		} else {
			alert("La operación se ha cancelado.");
		}
	}
}






  

