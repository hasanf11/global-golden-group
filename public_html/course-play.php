<?php 
include 'rcms/connect.php';
// include 'sitefunc.php';

$Id = GetPost('Id');

$Data = GetMediaData($Id,['Single'=>true]);
$q="select datatableid 'id'
from media_relation
where mediafilesid='$Id'";
$DataId = db_array($q);
 
foreach ($DataId as $id => $Arr) {
	$DataId = $id;
	break;
}
// $DataId = (empty($DataId)) ? 0:$DataId;
// $Bought = CourseBought(['Bool'=>true, 'CourseId'=>$DataId, 'UserId'=>$_SESSION['app']['UserId']]);
$Data=GetArticleData($DataId ,['Single'=>true] );
 
?>
<div id="course-play">
	<?php 
	$src = 'sitesdata/media_orig/';
	foreach ($Data['Media'] as $id1  => $arr) {
		if($arr['filetype'] !=1){
			if($arr['filetype'] !=6){	$src = 'sitesdata/media_orig/';   
			
				echo '<div class="top-strip">
				<div class="title">'.$Data['name'].' </div>
				<i class="fas fa-times icon close-shadow"></i>
				</div>
				<video src="'.$src.''.$arr['src'].'" class="video" controls controlsList="nodownload"></video>';
			}
			else {
				$src='';
				echo '<div class="top-strip">
			<div class="title">'.$Data['name'].' </div>
			<i class="fas fa-times icon close-shadow"></i>
			</div>
			<iframe src="'.$arr['src'].'" width="500" height="400" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe></div>
			</div>
			</div> ';
			}
			
		}
		
	}
 
	?>
</div>