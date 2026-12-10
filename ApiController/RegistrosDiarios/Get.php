<?php
// Create SQL Connection

header("Access-Control-Allow-Origin: *");

$self=$_SERVER['PHP_SELF'];
$thispath=dirname($_SERVER['PHP_SELF']);
$sitebasepath=$_SERVER['DOCUMENT_ROOT'];
require_once $sitebasepath."/Model/model.php";

$Model = new Model();



$return='';




    if(isset($_GET['Id_unidad'])) 
    { 
      $Id_unidad= $_GET['Id_unidad'];
      	$ArrayObj = $Model->MYSQLSelectWHERE('unidades_lastortolas','unidad_id',$Id_unidad);
        $return = json_encode( $ArrayObj );  
    } 
    else
    {
      $ArrayObj = $Model->MYSQLSelect('unidades_lastortolas');
      $return = json_encode( $ArrayObj );  
    } 




echo $return;

?>