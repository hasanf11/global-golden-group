-- phpMyAdmin SQL Dump
-- version 3.5.1
-- http://www.phpmyadmin.net
--
-- Host: localhost
-- Generation Time: Feb 04, 2019 at 02:02 PM
-- Server version: 5.5.24-log
-- PHP Version: 5.4.3

SET SQL_MODE="NO_AUTO_VALUE_ON_ZERO";
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8 */;

--
-- Database: `rcms`
--

-- --------------------------------------------------------

--
-- Table structure for table `datacategory`
--

CREATE TABLE IF NOT EXISTS `datacategory` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` text NOT NULL,
  `parent` int(11) DEFAULT '0',
  `pos` int(11) DEFAULT '0',
  `icon` text,
  `TemplateId` int(11) DEFAULT NULL,
  `link` text,
  `Target` text,
  `indate` text,
  `viewnb` int(11) DEFAULT NULL,
  `date` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `trash` int(1) NOT NULL DEFAULT '0',
  `seo-desc` text,
  `full-desc` text,
  `active` int(11) NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8 AUTO_INCREMENT=1 ;

-- --------------------------------------------------------

--
-- Table structure for table `datacategory_special`
--

CREATE TABLE IF NOT EXISTS `datacategory_special` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `catid` int(11) DEFAULT NULL,
  `specid` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 AUTO_INCREMENT=1 ;

-- --------------------------------------------------------

--
-- Table structure for table `datacategory_tags`
--

CREATE TABLE IF NOT EXISTS `datacategory_tags` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `catid` int(11) NOT NULL,
  `tagid` int(11) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 AUTO_INCREMENT=1 ;

-- --------------------------------------------------------

--
-- Table structure for table `datatable`
--

CREATE TABLE IF NOT EXISTS `datatable` (
  `id` int(4) NOT NULL AUTO_INCREMENT,
  `categoryid` int(4) DEFAULT NULL,
  `pos` int(4) NOT NULL DEFAULT '0',
  `viewnb` int(4) DEFAULT '0',
  `date` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `indate` mediumtext,
  `userid` int(4) DEFAULT NULL,
  `active` int(1) DEFAULT NULL,
  `trash` int(1) DEFAULT '0',
  `image` text,
  `desc` text,
  `name` text,
  `ad_pos` int(4) DEFAULT '0',
  `ads_in` int(4) DEFAULT '0',
  `link` text,
  `last_view` text,
  `files` text,
  `day` int(4) DEFAULT '0',
  `time_gmt` text,
  `time_local` text,
  `color` text,
  `icon` text,
  `number` text,
  `urgent` int(4) DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8 AUTO_INCREMENT=1 ;

-- --------------------------------------------------------

--
-- Table structure for table `datatable_special`
--

CREATE TABLE IF NOT EXISTS `datatable_special` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `dataid` int(11) DEFAULT NULL,
  `specid` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 AUTO_INCREMENT=1 ;

-- --------------------------------------------------------

--
-- Table structure for table `datatable_tags`
--

CREATE TABLE IF NOT EXISTS `datatable_tags` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `dataid` int(11) NOT NULL,
  `tagid` int(11) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 AUTO_INCREMENT=1 ;

-- --------------------------------------------------------

--
-- Table structure for table `devices`
--

CREATE TABLE IF NOT EXISTS `devices` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `deviceName` text NOT NULL,
  `deviceType` mediumtext NOT NULL,
  `deviceToken` mediumtext NOT NULL,
  `notification` int(1) NOT NULL DEFAULT '1',
  `date` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `userid` varchar(12) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 AUTO_INCREMENT=1 ;

-- --------------------------------------------------------

--
-- Table structure for table `enum_lang_detail`
--

CREATE TABLE IF NOT EXISTS `enum_lang_detail` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `enumId` int(11) NOT NULL,
  `languageId` int(11) NOT NULL,
  `translation` mediumtext NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 AUTO_INCREMENT=1 ;

-- --------------------------------------------------------

--
-- Table structure for table `enum_lang_general`
--

CREATE TABLE IF NOT EXISTS `enum_lang_general` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` mediumtext NOT NULL,
  `special` mediumtext NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 AUTO_INCREMENT=1 ;

-- --------------------------------------------------------

--
-- Table structure for table `general_vars`
--

CREATE TABLE IF NOT EXISTS `general_vars` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` mediumtext NOT NULL,
  `description` text,
  `option_class` mediumtext,
  `var` mediumtext NOT NULL,
  `link` text,
  `picURL` text,
  `pos` int(11) DEFAULT NULL,
  `parent` int(11) NOT NULL,
  `NeedPermission` int(1) NOT NULL DEFAULT '1',
  `trash` int(11) NOT NULL DEFAULT '0',
  `name__ar` text,
  `description__ar` text,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB  DEFAULT CHARSET=utf8 AUTO_INCREMENT=189 ;

--
-- Dumping data for table `general_vars`
--

INSERT INTO `general_vars` (`id`, `name`, `description`, `option_class`, `var`, `link`, `picURL`, `pos`, `parent`, `NeedPermission`, `trash`, `name__ar`, `description__ar`) VALUES
(1, 'fieldsTypes', NULL, '', 'fieldsTypes', NULL, NULL, 99, 0, 1, 0, NULL, NULL),
(2, 'Text', NULL, '', 'FType_Text', NULL, NULL, 0, 1, 1, 0, NULL, NULL),
(3, 'Number', NULL, '', 'FType_Number', NULL, NULL, 0, 1, 1, 0, NULL, NULL),
(6, 'Date', NULL, '', 'FType_Date', NULL, NULL, 0, 1, 1, 0, NULL, NULL),
(8, 'Select', NULL, '', 'FType_Select', NULL, NULL, 0, 1, 1, 0, NULL, NULL),
(10, 'CheckBox', NULL, '', 'FType_CheckBox', NULL, NULL, 0, 1, 1, 0, NULL, NULL),
(11, 'File', NULL, '', 'FType_File', NULL, NULL, 0, 1, 1, 0, NULL, NULL),
(12, 'Select_Options', NULL, '', 'Select_Options', NULL, NULL, 0, 0, 0, 0, NULL, NULL),
(13, 'SectionSpecial', NULL, NULL, 'SectionSpecial', NULL, NULL, 98, 0, 1, 0, NULL, NULL),
(14, 'ArticlesSpecial', NULL, NULL, 'ArticlesSpecial', NULL, NULL, 97, 0, 1, 0, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `includetype`
--

CREATE TABLE IF NOT EXISTS `includetype` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` mediumtext NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM  DEFAULT CHARSET=utf8 AUTO_INCREMENT=8 ;

--
-- Dumping data for table `includetype`
--

INSERT INTO `includetype` (`id`, `name`) VALUES
(1, 'Picture'),
(2, 'Attachment'),
(3, 'Include File'),
(4, 'Sound'),
(5, 'Video'),
(6, 'Youtube'),
(7, 'vimeo');

-- --------------------------------------------------------

--
-- Table structure for table `language`
--

CREATE TABLE IF NOT EXISTS `language` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` mediumtext,
  `tag` mediumtext,
  `flag` mediumtext,
  `direction` mediumtext,
  `defaultone` int(11) DEFAULT NULL,
  `active` int(11) DEFAULT NULL,
  `date` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM  DEFAULT CHARSET=utf8 AUTO_INCREMENT=9 ;

--
-- Dumping data for table `language`
--

INSERT INTO `language` (`id`, `name`, `tag`, `flag`, `direction`, `defaultone`, `active`, `date`) VALUES
(1, 'English', '', 'english.jpg', 'ltr', 1, 1, '2017-11-23 08:56:11'),
(2, 'Francais', 'fr', 'frensh.jpg', 'ltr', 0, 0, '2017-11-23 08:53:30'),
(3, 'Spanish', 'es', 'spanish.jpg', 'ltr', 0, 0, '2016-01-14 07:40:13'),
(4, 'Russian', 'rus', 'russian.jpg', 'ltr', 0, 0, '2016-02-18 07:09:42'),
(5, 'عربي', 'ar', 'arabic.jpg', 'rtl', 0, 0, '2017-11-23 08:55:04'),
(6, 'Persian', 'ps', 'persian.jpg', 'rtl', 0, 0, '2013-03-25 06:11:20');

-- --------------------------------------------------------

--
-- Table structure for table `media_captions`
--

CREATE TABLE IF NOT EXISTS `media_captions` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `dataid` int(11) NOT NULL DEFAULT '0',
  `mediaid` int(11) NOT NULL DEFAULT '0',
  `caption` text NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 AUTO_INCREMENT=1 ;

-- --------------------------------------------------------

--
-- Table structure for table `media_files`
--

CREATE TABLE IF NOT EXISTS `media_files` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `folderid` int(11) DEFAULT NULL,
  `name` mediumtext,
  `name_ar` mediumtext,
  `description` mediumtext,
  `filetype` mediumtext,
  `embed` mediumtext,
  `original` mediumtext,
  `pos` int(11) DEFAULT NULL,
  `usednb` double DEFAULT NULL,
  `viewnb` int(11) DEFAULT NULL,
  `downloadnb` int(11) DEFAULT NULL,
  `date` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `active` int(11) NOT NULL DEFAULT '1',
  `thumb` mediumtext,
  `name__ar` text,
  `description__ar` text,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8 AUTO_INCREMENT=1 ;

-- --------------------------------------------------------

--
-- Table structure for table `media_folders`
--

CREATE TABLE IF NOT EXISTS `media_folders` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` mediumtext,
  `parent` int(11) DEFAULT NULL,
  `pos` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8 AUTO_INCREMENT=1 ;

-- --------------------------------------------------------

--
-- Table structure for table `media_relation`
--

CREATE TABLE IF NOT EXISTS `media_relation` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `datatableid` int(11) NOT NULL,
  `mediafilesid` int(11) NOT NULL,
  `name` text,
  `field_id` int(11) NOT NULL,
  `lang_id` int(11) NOT NULL,
  `pos` int(11) NOT NULL,
  `default` int(11) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8 AUTO_INCREMENT=1 ;

-- --------------------------------------------------------

--
-- Table structure for table `media_relation_cat`
--

CREATE TABLE IF NOT EXISTS `media_relation_cat` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `categoryid` int(11) NOT NULL,
  `mediafilesid` int(11) NOT NULL,
  `name` text,
  `default` int(11) NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8 AUTO_INCREMENT=1 ;

-- --------------------------------------------------------

--
-- Table structure for table `system_fields`
--

CREATE TABLE IF NOT EXISTS `system_fields` (
  `Id` int(4) NOT NULL AUTO_INCREMENT,
  `Name` mediumtext,
  `ColumnName` varchar(32) NOT NULL,
  `Label` mediumtext,
  `Type` mediumtext,
  `property` int(11) NOT NULL,
  `Class` mediumtext,
  `Option` int(4) DEFAULT NULL,
  `OptionCat` int(11) NOT NULL DEFAULT '0',
  `Value` mediumtext,
  `Parameter` mediumtext,
  `ShowColumn` int(1) NOT NULL DEFAULT '0',
  `MultiLang` int(4) DEFAULT NULL,
  `Active` int(4) DEFAULT NULL,
  `isClass` int(1) NOT NULL DEFAULT '0',
  `Trash` int(1) NOT NULL DEFAULT '0',
  PRIMARY KEY (`Id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8 AUTO_INCREMENT=1 ;

-- --------------------------------------------------------

--
-- Table structure for table `system_template`
--

CREATE TABLE IF NOT EXISTS `system_template` (
  `Id` int(4) NOT NULL AUTO_INCREMENT,
  `Name` mediumtext,
  `Design` mediumtext,
  `Fields` mediumtext,
  `FieldsId` varchar(256) DEFAULT NULL,
  `Trash` int(1) NOT NULL DEFAULT '0',
  PRIMARY KEY (`Id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8 AUTO_INCREMENT=1 ;

-- --------------------------------------------------------

--
-- Table structure for table `system_template_fields`
--

CREATE TABLE IF NOT EXISTS `system_template_fields` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `fieldid` int(11) DEFAULT NULL,
  `tempid` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 AUTO_INCREMENT=1 ;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE IF NOT EXISTS `users` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `username` mediumtext,
  `password` mediumtext,
  `typeid` int(11) DEFAULT NULL,
  `name` mediumtext,
  `permissionid` int(11) DEFAULT NULL,
  `active` int(11) DEFAULT NULL,
  `date` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM  DEFAULT CHARSET=utf8 AUTO_INCREMENT=10 ;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `password`, `typeid`, `name`, `permissionid`, `active`, `date`) VALUES
(1, 'admin', '987654321', 1, 'admin', 1, 1, '2017-01-14 19:24:44'),
(2, 'hsein', '1', 99, 'Hsein', 1, 1, '2017-05-07 11:27:27'),
(9, 'hassan', 'H@ssan2010', 2, 'Hassan Alloush', NULL, 1, '2017-12-08 09:40:32');

-- --------------------------------------------------------

--
-- Table structure for table `usertype`
--

CREATE TABLE IF NOT EXISTS `usertype` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` mediumtext NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM  DEFAULT CHARSET=utf8 AUTO_INCREMENT=3 ;

--
-- Dumping data for table `usertype`
--

INSERT INTO `usertype` (`id`, `name`) VALUES
(1, 'Admin'),
(2, 'User');

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
