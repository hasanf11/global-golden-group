<?php
	if (!session_id()) session_start();
	
	/*["UserId"]=> string(1) "1" 
	["UserName"]=> string(6) "admin1" 
	["UserType"]=> string(5) "Admin" 
	["UserTypeId"]=> string(1) "1" 
	["UserLevel"]=> NULL 
	["fb_access_token"]=> string(0) "" 
	["LAST_ACTIVITY"]=> int(1572765424)*/
	
	function checkSession()
	{
	    if($_SESSION['UserId']=='' or floor($_SESSION['UserId'])<=0 or (floor($_SESSION['UserTypeId'])!=1 and floor($_SESSION['UserTypeId'])!=99))
    	{
    		die("<html><head>
    		<title>403 Forbidden</title>
    		</head><body>
    		<h1>Forbidden</h1>
    		<p>You don't have permission to access this page.</p>
    		<p>Additionally, a 403 Forbidden
    		error was encountered while trying to use an ErrorDocument to handle the request.</p>
    		<hr>
    		<address>Apache Server at alahad.tv.iq Port 80</address>
    		</body></html>");
    	}
	}
?>
<?php
function uploadFile($obj, $upFileType='*', $originalDirectory='../sitesdata/media_orig') {
	$arr_uploadfiles=array();
	
	foreach ($_FILES[$obj]["name"] as $key => $filename)
	{
		$err='';
		
		$extFile=strtolower(pathinfo($_FILES[$obj]['name'][$key], PATHINFO_EXTENSION));
		
		
		if($extFile=='')
			$err.='Error! '.$filename.' has invalid extention file<br>';
		else
		{
			if($upFileType!='*')
			{
				$arr_ext=explode(',',$upFileType);
				
				if(array_search($extFile, $arr_ext)===false)
					$err.='Error! '.$filename.' has invalid file type<br>';
			}	
		}
		
		if($err=='')
		{
			list($usec, $sec) = explode(" ", microtime());
			$microsec= ((float)$usec+date('s'));
			$microsec=substr($microsec,3);
			
			$file_origname=substr($filename,0,(-1*(strlen($extFile)+1)));
			$filetemp=$_FILES[$obj]["tmp_name"][$key];
			
			$filesize=round(($_FILES[$obj]["size"][$key]/1024),1);
			
			if($err=='')
			{
				
				$file_savename=$file_origname.'.'.$extFile;
				
				while(file_exists($originalDirectory.$file_savename))
				{
					$file_savename=$file_origname.'_'.date('YmdHi').'_'.$microsec.'.'.$extFile;
				}
				
				if(strlen($originalDirectory)>0)
				{	
					if (!move_uploaded_file($filetemp, $originalDirectory.$file_savename))
						$err.='Error! '.$filename.' Upload Original File failed<br>';
				}
				
			}
		}
		
		if($err=='')
			$arr_uploadfiles[]=$file_savename;
		else
			$arr_uploadfiles[]=$err;
	}
	
	return $arr_uploadfiles;
}

function uploadFileDynamic() {
	$FileType_Image = explode(',', "jpg,jpeg,png,gif");
	$FileType_Video = explode(',', "ogv,mp4,m4v,mov,wmv,avi,mpg,3gp,3g2");
	$FileType_Document = explode(',', "pdf,doc,ppt,odt,pptx,docx,pps,ppsx,xls,xlsx,key");
	
	$FileName_Image="../sitesdata/custom_image/";
	$FileName_Video="../sitesdata/custom_video/";
	$FileName_Document="../sitesdata/custom_document/";
	
	$arr_uploadfiles=array();
	
	foreach ((array)@$_FILES['fields']["name"] as $FiendName => $FileName)
	{
		$err='';
		
		$FileTemp = $_FILES['fields']['tmp_name'][$FiendName];
		$FileError = $_FILES['fields']['error'][$FiendName];
			if ( $FileError != 0 ) continue; // file has error
			
			$extFile=strtolower(pathinfo($FileName, PATHINFO_EXTENSION));
			if($extFile=='') $err .= 'Error! '.$FileName.' has invalid extention file<br>';
			
			if(array_search($extFile, $FileType_Image)!==false) $FieldPath = $FileName_Image;
			if(array_search($extFile, $FileType_Video)!==false) $FieldPath = $FileName_Video;
			if(array_search($extFile, $FileType_Document)!==false) $FieldPath = $FileName_Document;
			if ( ! isset ($FieldPath) ) $err .= 'Error! '.$FileName.' has invalid file type<br>';
			
			if( $err == '' )
			{
				$file_origname=substr($FileName,0,(-1*(strlen($extFile)+1)));
				$file_savename=$file_origname.'.'.$extFile;
				
				while(file_exists($FieldPath.$file_savename))
				{
					$file_savename=$file_origname.'_'.microtime(true).'.'.$extFile;
				}
				
				if ( ! move_uploaded_file ($FileTemp, $FieldPath.$file_savename) ) $err .= 'Error! '.$FileName.' Upload Original File failed<br>';
			}
			
			$arr_uploadfiles[$FiendName]=[];
			$arr_uploadfiles[$FiendName]['FieldPath'] = @$FieldPath.@$file_savename;
			$arr_uploadfiles[$FiendName]['Error'] = $err;
		}
		
		return $arr_uploadfiles;
	}
	?>