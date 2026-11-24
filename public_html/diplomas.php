<?php
$catid = GetPost("CatId");
$catsub  = FindCatData($catid);
$catidbanner = $catid;
$catdata = GetCatData($catidbanner);
$catdata1 = GetCatData($catidbanner)['parent'];

$articles = FindCatData($catidbanner);
$allArticles = FindCatData($catidbanner);

$link = "?page=diploma-details&CatId=";
$certid = GetCatSpecial("courses");
if ($catid == $certid) {
	$link = "?page=course-plan&CatId=";
}
$q = "select id, name, pos
from datacategory
where parent = $catdata1  
order by pos

";
$res = SendQuery($q);
$catsub = db_array($q);

?>
<div class="diplomas">
	<?php
	require_once 'page_banner.php';
	?>
	<div class="container">
		<div class="holder1">
			<?php

			echo '<div  >' . GetCatData($catdata1)['name'] . ' <i class="icon fas fa-chevron-right"></i>
			';
			foreach ($catsub as $id => $arr) {

				if ($arr['id'] == $catid) {
					$active = "active";
				} else {
					$active = "";
				}
				if ($arr['name'] == 'Membership') {
					$page = 'membership';
				} else {
					$page = 'diplomas';
				}


				echo '<a href="?page=' . $page . '&CatId=' . $arr['id'] . '" class="main-title ' . $active . ' ">' . $arr['name'] . ' </a>
			';
			}
			echo '</div>';
			?>
		</div>
		<div class="holder">
			<?php
			echo '<div class="desc">' . $catdata["full-desc"] . '</div>';

			echo '<div class="diplomas-list">';
			foreach ($articles as $id => $arr) {
				$media = FindMedia($id, 2, " order by mf.pos desc");
				reset($media);
				$first_key = key($media);
				$Img = $media[$first_key]["image"];
				echo '
				<div class="diploma-item">
				<div class="img-holder">
				<img src="' . $Img . '">
				<a href="' . $link . '' . $id . '" class="text-holder">
				<div class="item-title">' . $arr["name"] . '</div>
				</a>
				<a href="?page=course-plan&CatId=' . $id . '&s=1&action=details" class="apply" style="margin-top:10px;">
				Request Details
					</a>
				</div>
				</div>
				';
			}
			echo '</div>';
			?>
		</div>
	</div>

</div>
<!-- echo '<div class="pages">';

	$num = ceil((float)sizeof($allArticles)/8);
	if($num>3){
	echo '
	<div class="page fas fa-chevron-left"></div>
	';
}
for ($i=1; $i <= $num; $i++) { 
echo '
<div class="page">
	'.$i.'
</div>
';


}
if($num>3){
echo '
<div class="page fas fa-chevron-right"></siv>
	';
}

echo '</div>'; -->