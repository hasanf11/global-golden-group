<style>
	.e-p {
		color: #707070;
	}

	.e-p:hover {
		color: #fff;
	}
</style>
<div id="footer">

	<div class="container">
		<div class="holder">
			<div class="copy">2019 &copy; GGGROUP</div>
			<div>
				<?php
				$articleid = GetArticleSpecial("to");
				$email = GetArticleData($articleid)["link"];
				echo '<a href="mailto:' . $email . '" class="e-p" style="font-size:18px;display:block"><span style="color:#a1a1a1">Email: </span>' . $email . '</a>';
				$articleid = GetArticleSpecial("phone");
				$phone = GetArticleData($articleid)["name"];
				echo '<a href="tel:' . $phone . '" class="e-p" style="font-size:18px;display:block"><span style="color:#a1a1a1">Phone: </span>' . $phone . '</a>';
				?>
			</div>
			<div class="social">
				<a href="#" class="icon fab fa-facebook-f"></a>
				<a href="#" class="icon fab fa-instagram"></a>
				<a href="#" class="icon fab fa-linkedin"></a>
				<a href="#" class="icon fab fa-youtube"></a>
			</div>
		</div>
	</div>
</div>