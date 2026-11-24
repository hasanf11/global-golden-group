<?php
	function resizeimg($src_img= '', $resizeDirectory='' , $newwidth = '' , $newheight = '')
	{
		if($resizeDirectory=='')
		{
			$resizeDirectory='./images/';
		}
		elseif(!file_exists($resizeDirectory))
		{
			if( ! mkdir($resizeDirectory, 0755) )
			{
				$folder = __DIR__;
				var_dump ("can't create folder [{$resizeDirectory}] in [{$folder}]");
			}
		}
		
		if(file_exists($src_img))
		{
			if($newheight=='' and $newwidth=='')
			return $src_img;
			
			list($width_orig, $height_orig, $type_orig) = @getimagesize($src_img);
			
			//new width and height
			if($newheight=='' && $newwidth!='')
			$newheight=floor(($newwidth/$width_orig)*$height_orig);
			elseif($newwidth=='' && $newheight!='')
			$newwidth=floor(($newheight/$height_orig)*$width_orig);
			
			$arrName=explode('/',$src_img);
			$savename=substr($arrName[(count($arrName)-1)],0,-4).'w'.$newwidth.'h'.$newheight;
			$extension=substr($arrName[(count($arrName)-1)],-4);			
			
			if(!file_exists($resizeDirectory.$savename.$extension))
			{	
				if(list($width_orig, $height_orig, $type_orig) = @getimagesize($src_img))
				{
					if($type_orig != IMAGETYPE_GIF || IMAGETYPE_JPEG || IMAGETYPE_PNG )
					{
						//$extFile=strtolower(pathinfo($src_img, PATHINFO_EXTENSION));
						
						switch ($type_orig)
						{
							case IMAGETYPE_GIF  : $src = imagecreatefromgif($src_img);  break;
							case IMAGETYPE_JPEG : $src = imagecreatefromjpeg($src_img); break;
							case IMAGETYPE_PNG  : $src = imagecreatefrompng($src_img);  break;
						}
						
						$tmp = imagecreatetruecolor($newwidth, $newheight);
						imageantialias ($tmp, true);
						imagealphablending($tmp, false);
						imagesavealpha($tmp, true);
						
						$transparent = imagecolorallocatealpha($tmp, 255, 255, 255,127);
						imagefilledrectangle($tmp, 0, 0, $newwidth, $newheight, $transparent);
						imagecolortransparent  ( $tmp, $transparent);
						imagecopyresampled($tmp, $src, 0, 0, 0, 0, $newwidth, $newheight, $width_orig, $height_orig);
						
						switch ($type_orig)
						{
							case IMAGETYPE_JPEG:
							if(!imagejpeg($tmp, $resizeDirectory.$savename.'.jpg', 100))
							$err.='Error! '.$filename.' Failure in resizing the picture<br>';
							else
							return $resizeDirectory.$savename.'.jpg';
							break;
							case IMAGETYPE_GIF  :
							if(!imagegif($tmp, $resizeDirectory.$savename.'.gif'))
							$err.='Error! '.$filename.' Failure in resizing the picture<br>';
							else
							return $resizeDirectory.$savename.'.gif';
							break;
							
							case IMAGETYPE_PNG  :
							if(!imagepng($tmp, $resizeDirectory.$savename.'.png'))
							$err.='Error! '.$filename.' Failure in resizing the picture<br>';
							else
							return $resizeDirectory.$savename.'.png';
							break;
						}
					}
				}
			}
			else
			return $resizeDirectory.$savename.$extension;
		}
	}
?>