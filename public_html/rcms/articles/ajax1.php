<?php
	// if ($sId != 38) {
		// if ($to_date != "") $extra .= " and d.date <= '{$to_date}' ";
		// if ($from_date != "") $extra .= " and d.date >= '{$from_date}' ";
	// }
	
	while($row=mysqli_fetch_assoc($result))
	{
		$id=$row['id'];
		
		
		// ShowColumn
		foreach ($ShowColumnArr as $k => $v)
		{
			$ColumnName = $v['ColumnName'];
			$ColumnValue = $row[$ColumnName];
			switch ( $v['Type'] )
			{
				// Option
				case 8:
				case 9:
				case 10: $ColumnValue = getGVarName_Id($ColumnValue); break;
				
				default: break;
			}
			
			//echo "<td>{$ColumnValue}</td>";
		}
		
	}
?>