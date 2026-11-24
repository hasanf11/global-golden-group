<?php
$catid = GetPost("CatId");
$name = GetCatData($catid)['name'];
$why = GetCatSpecial("why");
$catData = GetCatData($why);
$catidbanner = $catid;
$article = findArticle($catid, ["single" => true]);
$catdata1 = GetCatData($catidbanner)['parent'];


$q = "select id, name, pos
from datacategory
where parent = $catdata1  
order by pos";
$res = SendQuery($q);
$catsub = db_array($q);
?>
<div class="membership">
	<?php
	require_once 'page_banner.php';
	?>
	<?php //if ($catid == $why): 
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
			<div class="title-apply">
				<div class="title"><?php echo $name; ?></div>
				<div class="item-bar"></div>
			</div>

			<div class="desc"><?php echo $catData['full-desc']; ?></div>
		</div>
	</div>
	<?php //endif 
	?>
</div>
<?php
if ($catid != $why) {
	require_once 'home_membership.php';
}
?>