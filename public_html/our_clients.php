<?php
$catid = GetPost("CatId");

$catidbanner = GetCatData($catid)['parent'];


// $articles = FindCatData($catidbanner);
$articles = findArticle($catid, ["single" => true]);
// var_dump($articles);

$catdata1 = GetCatData($catid)['parent'];


$q = "select id, name, pos
from datacategory
where parent = $catdata1  and active =1
order by pos";
$res = SendQuery($q);
$catsub = db_array($q);

?>
<div class="our-clients">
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
				if ($arr['name'] == 'Our Clients Say') {
					$page = 'clients-say';
				} else {
					$page = 'our-clients';
				}


				echo '<a href="?page=' . $page . '&CatId=' . $arr['id'] . '" class="main-title ' . $active . ' ">' . $arr['name'] . ' </a>
			';
			}
			echo '</div>';
			?>
		</div>
		<div class="holder">
			<div class="title-apply">
				<div class="title">
					<?php echo GetCatData($catid)['name']; ?>
				</div>
				<div class="item-bar"></div>
			</div>

			<?php

			echo '<div class="clients-list">';
			$arr["Media"] = FindMedia($articles["id"], 1, " order by mf.pos desc");
			foreach ($arr["Media"] as $id1 => $arr1) {


				echo '
					<div class="img-holder">
					<img src="' . $arr1["image"] . '">
					</div>
					
					';
			}
			echo '</div>';
			?>
		</div>
	</div>
</div>