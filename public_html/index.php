<!DOCTYPE HTML>
<html>

<?php
require_once 'rcms/connect.php';
require_once 'head.php';
$page = GetPost("page");
?>

<body>
	<div id="page">
		<!-- <a href="Downloadportfolio.php?Id=50" rel="lightbox">Click here</a> -->
		<?php
		require_once 'menu.php';
		switch ($page) {
			case 'home':
				require_once 'home.php';
				break;
			case 'about':
				require_once 'about.php';
				break;
			case 'course-plan':
				require_once 'course_plan.php';
				break;
			case 'membership':
				require_once 'membership.php';
				break;
			case 'services':
				require_once 'services.php';
				break;
			case 'bulliten':
				require_once 'our_bulliten.php';
				break;
			case 'diplomas':
				require_once 'diplomas.php';
				break;
			case 'contact':
				require_once 'contact.php';
				break;
			case 'learning-methods':
				require_once 'learning_methods.php';
				break;
			case 'method-details':
				require_once 'method_details.php';
				break;
			case 'diploma-details':
				require_once 'diploma_details.php';
				break;
			case 'bulliten-details':
				require_once 'bulliten_details.php';
				break;
			case 'clients-say':
				require_once 'clients_say.php';
				break;
			case 'our-clients':
				require_once 'our_clients.php';
				break;
			case 'course-details':
				require_once 'course_details.php';
				break;
			case 'portfolio':
				require_once 'portfolio.php';
				break;
			case 'subscribe':
				require_once 'subscribe.php';
				break;
			case 'portfolio-details':
				require_once 'portfolio_details.php';
				break;
			case 'search-courses':
				require_once 'search.php';
				break;
			case 'upcoming-courses':
				require_once 'upcoming_courses.php';
				break;

			default:
				require_once 'home.php';
				break;
		}

		require_once 'footer.php';
		?>


			<div class="shadow-box">
				<div class="overlay close-shadow">

				</div>
				<div class="box-holder">

				</div>
			</div>
	</div>
	<script>
		Shadowbox.init();
	</script>
	<script type="text/javascript" src="js/jquery.countTo.js"></script>
	<script type="text/javascript" src="js/general.js"></script>
</body>

</html>