<?php 
$catid = GetPost("CatId");
$catidbanner = $catid;
$cid = GetPost("cid");
$where = "";
// var_dump($_POST);
if (!empty($cid)) {
	$where = " and courseid = {$cid}";
	$aid = GetPost("aid");
	if (!empty($aid)) {
		$where .= " and id = {$aid}";
	}
}
$articles = findArticle($catid, ["Where" => $where]);

$coursesid = GetCatSpecial("courses");
$coursesArticles = FindCatData($coursesid);
// var_dump($articles);
?>
<div class="portfolio">
	<?php 
	require_once 'page_banner.php';
	?>
	<div class="container">
		<div class="holder">

			<div class="form">							
				<form method="post">
					<select class="course" name="cid">
						<option value="0">Course Name</option>
						<?php 
						foreach ($coursesArticles as $id => $arr) {
							echo '<option value="'.$id.'">'.$arr["name"].'</option>';
						}
						?>
					</select>
					<select class="album" name="aid">
						<option value="0">Album Name</option>

					</select>
					<button class="submit">Search</button>
				</form>
			</div>
		<!-- 	<div class="title">
				<?php //echo GetCatData($catid)['name']; ?>
			</div> -->
			<!-- <div class="item-bar"></div> -->
			<div class="gallery">
				<?php 
				foreach ($articles as $id => $arr) {
					echo '
					<a href="?page=portfolio-details&CatId='.$catid.'&id='.$id.'" class="gallery-item">
					<div class="img-holder">
					<img src="'.$arr["Img"].'">
					<div class="text-holder">
					<div class="item-title">'.$arr["name"].'</div>
					</div>
					</div>
					</a>
					';
				}
				?>
			</div>
		</div>
		
	</div>

</div>
<?php 
if (!empty($cid)) {
	echo '
	var cat = "'.$cid.'";
	$(".course").val(cat);
	</script>
	';
}
?>
<script>
	$(document).ready(function(){
		$('#portfolio-slider').owlCarousel({
			loop: true,
			autoplay: true,
			autoplayTimeout:5000,
			autoplayHoverPause:true,
			rtl: true,
			nav:true,
			dots:false,
			margin:30,
			responsive: {
				0: {
					items: 1,
				},
				1024: {
					items:3,
				}
			}
		});
		$(".course").on('change',function () {
			var $id = $(this).val();
			$(".album").html('<select class="album" name="album">'
				+'<option value="0">Album Name</option></select>');
			if ($id) {
				$.ajax({
					url: 'get_albums.php',
					method: 'post',
					data: {id:$id},

				}).done(function(res){
					var names = res.split(",");
					// console.log(names);
					names.forEach(function(entry) {
						var sep=entry.indexOf("|");
						var id = entry.substring(0, sep);
						var title = entry.substring(sep+1);
						$(".album").append('<option value="'+id+'">'+title+'</option>');
					});
				});
			}
		});
	});
</script>
<?php 
if (!empty($cid)) {
	$aid = GetPost("aid");
	if (!empty($aid)) {
		// echo '
		// <script>
		// $(document).ready(function(){
		// 	var cat = "'.$aid.'";
		// 	$(".album").val(cat);
		// });
		// </script>
		// ';
	}
}
?>