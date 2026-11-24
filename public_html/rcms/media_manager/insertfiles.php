<?php
	include_once('../connect.php');
	
	$p=(int)@$_GET['p'];
	$allid=@$_GET['allid'];
	$thumb_preview='';
	if($allid!='')
	{
		$result=SendQuery ($q=" select m.*, r.name 'name1'
			from media_files m 
			left join media_relation r 
			on r.mediafilesid = m.id and r.datatableid = '{$p}' 
			where m.id in($allid) 
			order by m.filetype ");
		while($row=mysqli_fetch_array($result))
		{
			$id=$row['id'];
			$name=$row['name'];
			$filetype=$row['filetype'];
			$original=$row['original'];
			$usednb=$row['usednb'];
			$viewnb=$row['viewnb'];
			$date=$row['date'];
			$embed=$row['embed'];
			$name1=$row['name1'];
			
			if($embed!='')
			{
				$copylink=$embed;
				
				$array = explode('=',$embed);
				$array1=explode('&',@$array[1]);
				$link=@$array1[0];
				$embed=$link;
			}			
			
			if($filetype==1 and $original!='')
			{
				$w=''; $h='50';
				$newImg=$sitesdata.'media_orig/'.$original;
				
				$thumb_preview.='
				<div class="thumbItem">
					<div class="thumbBox" nid="'.$id.'" href="'.$sitesdata.'media_orig/'.$original.'" rel="lightbox[mediafile'.$id.']">
						<div class="removeImg" onclick="removeImg(this)">x</div>
						<img border="1" src="'.$newImg.'" style="height:50px" title="'.$name.'" >
					</div>
					<input type="text" placeholder="Caption..." name=img_name['.$id.'] value="'.$name1.'">
				</div>';
				
			}
			elseif($filetype==2 and $original!='')
			{
				$icon='attachfile.png';
				
				$extPos=strrpos($original,'.');
				if($extPos!==false)
				{
					$ext=substr($original,$extPos+1);
					
					if($ext=='doc' or $ext=='docx')
					$icon='word.png';
					elseif($ext=='pdf')
					$icon='pdf.png';
					elseif($ext=='txt')
					$icon='text.png';
					elseif($ext=='html')
					$icon='html.png';
					elseif($ext=='xls' or $ext=='xlsx')
					$icon='excel.png';
				}
				
				$thumb_preview.='
				<div class="thumbItem">
					<div class="thumbBox" nid="'.$id.'" href="'.$sitesdata.'media_file/'.$original.'" rel="lightbox[mediafile'.$id.']">
						<div class="removeImg" onclick="removeImg(this)">x</div>
						<img border="1" src="media_manager/images/'.$icon.'" style="height:50px" title="'.$name.'" >
					</div>
					<input type="text" placeholder="Caption..." name=img_name['.$id.'] value="'.$name1.'">
				</div>';
				
				$copylink=$website.'sitesdata/media_file/'.$original;
			}
			elseif($filetype==4 and $original!='')
			{
				$thumb_preview.='
				<div class="thumbItem">
					<div class="thumbBox" nid="'.$id.'" onclick="popUpWindow(\''.$sitesdata.'media_file/'.$original.'\', \'\',420,315)" rel="lightbox[mediafile'.$id.']">
						<div class="removeImg" onclick="removeImg(this)">x</div>
						<img border="1" src="media_manager/images/soundfile.png" style="height:50px" title="'.$name.'" >
					</div>
					<input type="text" placeholder="Caption..." name=img_name['.$id.'] value="'.$name1.'">
				</div>';
				
				$copylink=$website.'sitesdata/media_file/'.$original;
			}
			elseif($filetype==5 and $original!='')
			{
				$thumb_preview.='
				<div class="thumbItem">
					<div class="thumbBox" nid="'.$id.'" href="'.$sitesdata.'media_file/'.$original.'" rel="lightbox[mediafile'.$id.']">
						<div class="removeImg" onclick="removeImg(this)">x</div>
						<img border="1" src="media_manager/images/videofile.png" style="height:50px" title="'.$name.'" >
					</div>
					<input type="text" placeholder="Caption..." name=img_name['.$id.'] value="'.$name1.'">
				</div>';
				
				$copylink=$website.'sitesdata/media_file/'.$original;
			}
			elseif($filetype==6 and $embed!='')
			{
				$thumb_preview.='
				<div class="thumbItem">
					<div class="thumbBox" nid="'.$id.'" onclick="popUpWindow(\'media_manager/video.php?link='.$embed.'\',\'\',\'\')">
						<div class="removeImg" onclick="removeImg(this)">x</div>
						<img border="1" src="http://img.youtube.com/vi/'.$embed.'/default.jpg" style="height:50px" title="'.$name.'" >
					</div>
					<input type="text" placeholder="Caption..." name=img_name['.$id.'] value="'.$name1.'">
				</div>';
			}
			elseif($original!='')
			$thumb_preview.='
				<div class="thumbItem">
					<div class="thumbBox" nid="'.$id.'" href="'.$sitesdata.'media_file/'.$original.'" rel="lightbox[mediafile'.$id.']">
						<div class="removeImg" onclick="removeImg(this)">x</div>
						<img border="1" src="media_manager/images/infofile.png" style="height:50px" title="'.$name.'" >
					</div>
					<input type="text" placeholder="Caption..." name=img_name['.$id.'] value="'.$name1.'">
				</div>';
		}
		echo $thumb_preview;
	}
	else
	echo ''; //Error
?>