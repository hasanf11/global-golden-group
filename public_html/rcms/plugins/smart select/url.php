<?php 
include 'connect.php';

$Value = $_POST['Value'];
$Limit = $_POST['Limit'];
$Last = $_POST['Last'];

$q = "select id, name 
from datatable
where name like '%$Value%'
order by id
limit $Last, $Limit";
$res=mysqli_query($db, $q);
while($row=mysqli_fetch_assoc($res)) {
	echo '<div class="s-item" data-value="'.$row['id'].'">'.$row['name'].'</div>';
}
?>