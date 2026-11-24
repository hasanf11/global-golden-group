<?php
	include_once("connect.php");
	include_once("uploadfilev2.php");
	include_once("autoresize.php");
	$mSuperUser = 99;
	
	$Table_Category = 'datacategory';
	$Table_Data = 'datatable';
	
	$ProjectName="RCMS";
	$arrmonth_ar=  array("كانون الثاني","شباط","آذار","نيسان","أيار","حزيران","تموز","آب","أيلول","تشرين الأول","تشرين الثاني","كانون الأول");
	$arrmonth_en=  array("jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec");
	
	$arrdays_ar=  array("الأحد","الإثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت");
	$arrdays_en=  array("Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday");
	
	$currentDate= date("Y-m-d");
	$todayDate = date("Y-m-d g:i a");// current date
	$currentTime = time($todayDate); //Change date into time
	$timeAfterOneHour = $currentTime+(60*60*9);
	$localdate=date("20y-m-d H:i:s",$timeAfterOneHour);
	
	list($today,$time)=explode(" ",$localdate);
	//$nowtime=date('20y-m-d H:i:s');
	
	$dateform1=date("w-d-n-Y",$timeAfterOneHour);
	list($Dweek,$Dday,$Dmonth,$Dyear)=explode('-',$dateform1);
	$fulldate1='Lebanon: '.date("g:i",$timeAfterOneHour).' | '.$arrdays_ar[$Dweek].' '.$Dday.' '.$arrmonth_ar[$Dmonth-1].' '.$Dyear;
	
	$sitepath='';
	$sitesdata='../sitesdata/';
	$website=strtok($_SERVER["REQUEST_URI"],'?');
	
	$arr_tagEXCEPTION=  array("for","also","when","why","what","who","maybe", "and", "the", "with", "within", "without");
	
	// $texteditoricon="toolbar : [[ 'Source'], ['Bold', 'Italic', 'Underline', 'Superscript', 'Strike'],['TextColor'],['Font','FontSize','RemoveFormat'],['NumberedList','BulletedList','-','JustifyLeft','JustifyCenter','JustifyRight','JustifyBlock'],['BidiLtr','BidiRtl'],['Link','Unlink','Anchor'],['Image','Table','Flash','SpecialChar','PageBreak','Iframe','Maximize']]";
	
	
?>