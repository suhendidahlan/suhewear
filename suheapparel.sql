-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jul 28, 2026 at 06:44 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `suheapparel`
--

-- --------------------------------------------------------

--
-- Table structure for table `aboutus`
--

CREATE TABLE `aboutus` (
  `id` varchar(191) NOT NULL,
  `kategori` varchar(191) NOT NULL,
  `title` varchar(191) NOT NULL,
  `subTitle` varchar(191) NOT NULL,
  `isi` text NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `accounts`
--

CREATE TABLE `accounts` (
  `id` varchar(191) NOT NULL,
  `user_id` varchar(191) NOT NULL,
  `type` varchar(191) NOT NULL,
  `provider` varchar(191) NOT NULL,
  `provider_account_id` varchar(191) NOT NULL,
  `refresh_token` text DEFAULT NULL,
  `access_token` text DEFAULT NULL,
  `expires_at` int(11) DEFAULT NULL,
  `token_type` varchar(191) DEFAULT NULL,
  `scope` varchar(191) DEFAULT NULL,
  `id_token` text DEFAULT NULL,
  `session_state` varchar(191) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `artikel`
--

CREATE TABLE `artikel` (
  `id` varchar(191) NOT NULL,
  `gambar` varchar(191) NOT NULL,
  `keyGambar` varchar(191) NOT NULL,
  `tema` varchar(191) NOT NULL,
  `title` varchar(191) NOT NULL,
  `subTitle` varchar(191) NOT NULL,
  `isi` varchar(191) NOT NULL,
  `penulis` varchar(191) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `boardcommittee`
--

CREATE TABLE `boardcommittee` (
  `id` varchar(191) NOT NULL,
  `foto` varchar(191) NOT NULL,
  `keyFoto` varchar(191) NOT NULL,
  `nama` varchar(191) NOT NULL,
  `kategori` varchar(191) NOT NULL,
  `jabatan` varchar(191) NOT NULL,
  `noTelp` varchar(191) NOT NULL,
  `email` varchar(191) NOT NULL,
  `ig` varchar(191) NOT NULL,
  `igLink` varchar(191) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `categorycus`
--

CREATE TABLE `categorycus` (
  `id` varchar(191) NOT NULL,
  `title` varchar(191) NOT NULL,
  `subTitle` varchar(191) NOT NULL,
  `image` varchar(191) NOT NULL,
  `keyImage` varchar(191) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `city`
--

CREATE TABLE `city` (
  `id` varchar(191) NOT NULL,
  `idProvince` varchar(191) NOT NULL,
  `title` varchar(191) NOT NULL,
  `kode` varchar(191) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `city`
--

INSERT INTO `city` (`id`, `idProvince`, `title`, `kode`, `createdAt`, `updatedAt`) VALUES
('cmnx38wnv00124bh3uxfclcnd', 'cmnx2yswp000e4bh305qo8n9d', 'Cianjur', 'cjr', '2026-04-13 11:07:22.075', '2026-04-13 11:07:22.075'),
('cmnx397j500134bh3gv5zzdmm', 'cmnx2yswp000e4bh305qo8n9d', 'Bandung', 'bdg', '2026-04-13 11:07:36.161', '2026-04-13 11:07:36.161'),
('cmnx39gfa00144bh352cyrojp', 'cmnx2yswp000e4bh305qo8n9d', 'Bandung Kota', 'bdgk', '2026-04-13 11:07:47.685', '2026-04-13 11:07:47.685'),
('cmnx39oap00154bh3ahpc2su3', 'cmnx2yswp000e4bh305qo8n9d', 'Cimahi', 'cmh', '2026-04-13 11:07:57.889', '2026-04-13 11:07:57.889'),
('cmnx3a4ij00164bh3mnimgr3g', 'cmnx2yswp000e4bh305qo8n9d', 'Bandung Barat', 'bbt', '2026-04-13 11:08:18.907', '2026-04-13 11:08:18.907'),
('cmnx3aikp00174bh30a7nbwq2', 'cmnx2yswp000e4bh305qo8n9d', 'Sukabumi', 'smi', '2026-04-13 11:08:37.129', '2026-04-13 11:08:37.129'),
('cmnx3aqa300184bh3j4o8ksj3', 'cmnx2yswp000e4bh305qo8n9d', 'Sukabumi Kota', 'smik', '2026-04-13 11:08:47.115', '2026-04-13 11:08:47.115'),
('cmnx3axaq00194bh30njwwx9p', 'cmnx2yswp000e4bh305qo8n9d', 'Garut', 'grt', '2026-04-13 11:08:56.210', '2026-04-13 11:08:56.210'),
('cmnx3bbrg001a4bh3x0yt4is3', 'cmnx2yswp000e4bh305qo8n9d', 'Bogor', 'bgr', '2026-04-13 11:09:14.956', '2026-04-13 11:09:14.956'),
('cmnx3bizx001b4bh30b81udjg', 'cmnx2yswp000e4bh305qo8n9d', 'Bogor Kota', 'bgrk', '2026-04-13 11:09:24.333', '2026-04-13 11:09:24.333'),
('cmnx3bwtw001c4bh34alnh42d', 'cmnx2yswp000e4bh305qo8n9d', 'Depok', 'dpk', '2026-04-13 11:09:42.260', '2026-04-13 11:09:42.260'),
('cmnx3c2f5001d4bh3hwy6gxdi', 'cmnx2yswp000e4bh305qo8n9d', 'Bekasi', 'bks', '2026-04-13 11:09:49.505', '2026-04-13 11:09:49.505'),
('cmnx3c9xa001e4bh31v33uyqr', 'cmnx2yswp000e4bh305qo8n9d', 'Bekasi Kota', 'bksk', '2026-04-13 11:09:59.229', '2026-04-13 11:09:59.229'),
('cmnx3cj1a001f4bh36umu2op1', 'cmnx2yswp000e4bh305qo8n9d', 'Purwakarta', 'pwk', '2026-04-13 11:10:11.039', '2026-04-13 11:10:11.039'),
('cmnx3cyyc001g4bh395irc7nq', 'cmnx2yswp000e4bh305qo8n9d', 'Sumedang', 'smd', '2026-04-13 11:10:31.667', '2026-04-13 11:10:31.667'),
('cmnx3d66i001h4bh3uxmwol4x', 'cmnx2yswp000e4bh305qo8n9d', 'Tasikmalaya', 'tsk', '2026-04-13 11:10:41.034', '2026-04-13 11:10:41.034'),
('cmnx3dfyi001i4bh3dvyg00f3', 'cmnx2yswp000e4bh305qo8n9d', 'Tasikmalaya Kota', 'tskk', '2026-04-13 11:10:53.706', '2026-04-13 11:10:53.706'),
('cmnx3dt3v001j4bh3kracf7c3', 'cmnx2yswp000e4bh305qo8n9d', 'Karawang', 'krw', '2026-04-13 11:11:10.747', '2026-04-13 11:11:10.747'),
('cmnx3e1fy001k4bh3c3i36uv6', 'cmnx2yswp000e4bh305qo8n9d', 'Kuningan', 'kun', '2026-04-13 11:11:21.550', '2026-04-13 11:11:21.550'),
('cmnx3e8tj001l4bh3dbevogw2', 'cmnx2yswp000e4bh305qo8n9d', 'Ciamis', 'cms', '2026-04-13 11:11:31.110', '2026-04-13 11:11:31.110'),
('cmnx3ehnw001m4bh3g5iek4ep', 'cmnx2yswp000e4bh305qo8n9d', 'Pangandaran', 'png', '2026-04-13 11:11:42.572', '2026-04-13 11:11:42.572'),
('cmnx3eo4a001n4bh3htte9a1u', 'cmnx2yswp000e4bh305qo8n9d', 'Banjar', 'bjr', '2026-04-13 11:11:50.937', '2026-04-13 11:11:50.937'),
('cmnx3eu0y001o4bh31hacy1eq', 'cmnx2yswp000e4bh305qo8n9d', 'Cirebon', 'crb', '2026-04-13 11:11:58.594', '2026-04-13 11:11:58.594'),
('cmnx3f02w001p4bh3cevd9uc7', 'cmnx2yswp000e4bh305qo8n9d', 'Cirebon Kota', 'crbk', '2026-04-13 11:12:06.439', '2026-04-13 11:12:06.439'),
('cmnx3fau1001q4bh3ernqxzpz', 'cmnx2yswp000e4bh305qo8n9d', 'Majalengka', 'mjk', '2026-04-13 11:12:20.377', '2026-04-13 11:12:20.377'),
('cmo4cd6gl0000s5oozbl13g9h', 'cmnx2z049000f4bh3a4nznkuh', 'Banjarnegara', 'bjrngr', '2026-04-18 12:57:01.172', '2026-04-18 12:57:01.172'),
('cmo4cdknr0001s5ooda1se4ty', 'cmnx2z049000f4bh3a4nznkuh', 'Banyumas', 'bnyms', '2026-04-18 12:57:19.575', '2026-04-18 12:57:19.575'),
('cmo4cdugs0002s5oob0swomua', 'cmnx2z049000f4bh3a4nznkuh', 'Batang', 'btg', '2026-04-18 12:57:32.285', '2026-04-18 12:57:32.285'),
('cmo4ce9lc0003s5ooeb25ll5e', 'cmnx2z049000f4bh3a4nznkuh', 'Blora', 'blr', '2026-04-18 12:57:51.888', '2026-04-18 12:57:51.888'),
('cmo4cekj80004s5oooylzpsz7', 'cmnx2z049000f4bh3a4nznkuh', 'Boyolali', 'boyo', '2026-04-18 12:58:06.068', '2026-04-18 12:58:06.068'),
('cmo4ceu5a0005s5ooe64uiidz', 'cmnx2z049000f4bh3a4nznkuh', 'Brebes', 'bre', '2026-04-18 12:58:18.526', '2026-04-18 12:58:18.526'),
('cmo4cf47h0006s5oo6r0weds5', 'cmnx2z049000f4bh3a4nznkuh', 'Cilacap', 'clcp', '2026-04-18 12:58:31.566', '2026-04-18 12:58:31.566'),
('cmo4cfeyz0007s5ooqrzdci8r', 'cmnx2z049000f4bh3a4nznkuh', 'Demak', 'dmk', '2026-04-18 12:58:45.515', '2026-04-18 12:58:45.515'),
('cmo4cfsvj0008s5ooho4xkzg6', 'cmnx2z049000f4bh3a4nznkuh', 'Grobogan', 'grbn', '2026-04-18 12:59:03.535', '2026-04-18 12:59:03.535'),
('cmo4cg54s0009s5oolboemx86', 'cmnx2z049000f4bh3a4nznkuh', 'Jepara', 'jpr', '2026-04-18 12:59:19.420', '2026-04-18 12:59:19.420'),
('cmo4cglij000as5ooo87w95af', 'cmnx2z049000f4bh3a4nznkuh', 'Karanganyar', 'krganr', '2026-04-18 12:59:40.651', '2026-04-18 12:59:40.651'),
('cmo4cgza0000bs5oo1thv1r7j', 'cmnx2z049000f4bh3a4nznkuh', 'Kebumen', 'kbm', '2026-04-18 12:59:58.488', '2026-04-18 12:59:58.488'),
('cmo4chbmt000cs5oo0l8chksk', 'cmnx2z049000f4bh3a4nznkuh', 'Kendal', 'kdl', '2026-04-18 13:00:14.500', '2026-04-18 13:00:14.500'),
('cmo4chkv7000ds5oopb0by3gd', 'cmnx2z049000f4bh3a4nznkuh', 'Klaten', 'kltn', '2026-04-18 13:00:26.467', '2026-04-18 13:00:26.467'),
('cmo4chsvn000es5oof7j5b2iv', 'cmnx2z049000f4bh3a4nznkuh', 'Kudus', 'kds', '2026-04-18 13:00:36.851', '2026-04-18 13:00:36.851'),
('cmo4ci435000fs5ooazxac9zf', 'cmnx2z049000f4bh3a4nznkuh', 'Magelang', 'mgl', '2026-04-18 13:00:51.377', '2026-04-18 13:00:51.377'),
('cmo4ciefn000gs5ook0i95jtt', 'cmnx2z049000f4bh3a4nznkuh', 'Pati', 'pti', '2026-04-18 13:01:04.786', '2026-04-18 13:01:04.786'),
('cmo4cipk4000hs5oo0g3eumn5', 'cmnx2z049000f4bh3a4nznkuh', 'Pekalongan', 'pkln', '2026-04-18 13:01:19.205', '2026-04-18 13:01:19.205'),
('cmo4cj0rw000is5oozz5ag6j3', 'cmnx2z049000f4bh3a4nznkuh', 'Pemalang', 'pml', '2026-04-18 13:01:33.740', '2026-04-18 13:01:33.740'),
('cmo4cj8ta000js5ooz2yq70xr', 'cmnx2z049000f4bh3a4nznkuh', 'Purbalingga', 'purba', '2026-04-18 13:01:44.158', '2026-04-18 13:01:44.158'),
('cmo4cjlz7000ks5ooyag3vjyq', 'cmnx2z049000f4bh3a4nznkuh', 'Purworejo', 'prjo', '2026-04-18 13:02:01.219', '2026-04-18 13:02:01.219'),
('cmo4cjun5000ls5ooi3sq6ubc', 'cmnx2z049000f4bh3a4nznkuh', 'Rembang', 'rmb', '2026-04-18 13:02:12.450', '2026-04-18 13:02:12.450'),
('cmo4ck28a000ms5oo6ope4jpb', 'cmnx2z049000f4bh3a4nznkuh', 'Semarang', 'smr', '2026-04-18 13:02:22.282', '2026-04-18 13:02:22.282'),
('cmo4ck9jt000ns5oo1s9lqgdm', 'cmnx2z049000f4bh3a4nznkuh', 'Sragen', 'srg', '2026-04-18 13:02:31.769', '2026-04-18 13:02:31.769'),
('cmo4ckq6u000os5oofv2xvx67', 'cmnx2z049000f4bh3a4nznkuh', 'Sukoharjo', 'skrjo', '2026-04-18 13:02:53.333', '2026-04-18 13:02:53.333'),
('cmo4ckzfg000ps5oo0f3gqm83', 'cmnx2z049000f4bh3a4nznkuh', 'Tegal', 'tgl', '2026-04-18 13:03:05.308', '2026-04-18 13:03:05.308'),
('cmo4clbno000qs5ooidhzg2uy', 'cmnx2z049000f4bh3a4nznkuh', 'Temanggung', 'tmg', '2026-04-18 13:03:21.155', '2026-04-18 13:03:21.155'),
('cmo4cligb000rs5ooxtdpdsyw', 'cmnx2z049000f4bh3a4nznkuh', 'Wonogiri', 'wono', '2026-04-18 13:03:29.963', '2026-04-18 13:03:29.963'),
('cmo4clwcu000ss5ooqalmcp93', 'cmnx2z049000f4bh3a4nznkuh', 'Wonosobo', 'wsbo', '2026-04-18 13:03:47.981', '2026-04-18 13:03:47.981'),
('cmo4cmaro000ts5ooei3908s6', 'cmnx2z049000f4bh3a4nznkuh', 'Magelang Kota', 'mglk', '2026-04-18 13:04:06.659', '2026-04-18 13:04:06.659'),
('cmo4cmt1o000us5oo3onbsdew', 'cmnx2z049000f4bh3a4nznkuh', 'Pekalongan Kota', 'pklk', '2026-04-18 13:04:30.348', '2026-04-18 13:04:30.348'),
('cmo4cn70m000vs5oo87c2zntp', 'cmnx2z049000f4bh3a4nznkuh', 'Salatiga Kota', 'sltg', '2026-04-18 13:04:48.453', '2026-04-18 13:04:48.453'),
('cmo4cnh37000ws5oosvnd4yvo', 'cmnx2z049000f4bh3a4nznkuh', 'Semarang Kota', 'smrk', '2026-04-18 13:05:01.507', '2026-04-18 13:05:01.507'),
('cmo4cnsbe000xs5ooybzex6ol', 'cmnx2z049000f4bh3a4nznkuh', 'Surakarta Kota', 'sura', '2026-04-18 13:05:16.058', '2026-04-18 13:05:16.058'),
('cmo4co0jx000ys5oox3p1rim7', 'cmnx2z049000f4bh3a4nznkuh', 'Tegal Kota', 'tglk', '2026-04-18 13:05:26.733', '2026-04-18 13:05:26.733'),
('cmo4cptc9000zs5oozrcypn4x', 'cmnx2yswp000e4bh305qo8n9d', 'Subang', 'sbg', '2026-04-18 13:06:50.697', '2026-04-18 13:06:50.697'),
('cmo4crale0010s5oool0jh79g', 'cmnx2zirn000h4bh3irryhkrs', 'Madiun', 'mdun', '2026-04-18 13:07:59.714', '2026-04-18 13:07:59.714'),
('cmo4crwd50011s5ooa3y7ys6s', 'cmnx2zirn000h4bh3irryhkrs', 'Magetan', 'mgtn', '2026-04-18 13:08:27.929', '2026-04-18 13:08:27.929'),
('cmo4cs4e20012s5oocf38gc99', 'cmnx2zirn000h4bh3irryhkrs', 'Pacitan', 'pctn', '2026-04-18 13:08:38.331', '2026-04-18 13:08:38.331'),
('cmo4csi2z0013s5ooxmp181u2', 'cmnx2zirn000h4bh3irryhkrs', 'Ponorogo', 'pnrg', '2026-04-18 13:08:56.075', '2026-04-18 13:08:56.075'),
('cmo4csqyz0014s5ooerswxlel', 'cmnx2zirn000h4bh3irryhkrs', 'Ngawi', 'ngw', '2026-04-18 13:09:07.595', '2026-04-18 13:09:07.595'),
('cmo4ct2wi0015s5ootfp7662r', 'cmnx2zirn000h4bh3irryhkrs', 'Trenggalek', 'trglk', '2026-04-18 13:09:23.058', '2026-04-18 13:09:23.058'),
('cmo4cthqq0016s5oonzr31j1v', 'cmnx2zirn000h4bh3irryhkrs', 'Tulungagung', 'tlgagg', '2026-04-18 13:09:42.290', '2026-04-18 13:09:42.290'),
('cmo4ctrga0017s5ooy6mpus8u', 'cmnx2zirn000h4bh3irryhkrs', 'Blitar', 'bltr', '2026-04-18 13:09:54.874', '2026-04-18 13:09:54.874'),
('cmo4cu34t0018s5oodvz1rx8y', 'cmnx2zirn000h4bh3irryhkrs', 'Nganjuk', 'ngjk', '2026-04-18 13:10:10.012', '2026-04-18 13:10:10.012'),
('cmo4cugxw0019s5oov542x00t', 'cmnx2zirn000h4bh3irryhkrs', 'Bojonegoro', 'bjngr', '2026-04-18 13:10:27.907', '2026-04-18 13:10:27.907'),
('cmo4cuoya001as5oocfulu3n2', 'cmnx2zirn000h4bh3irryhkrs', 'Tuban', 'tbn', '2026-04-18 13:10:38.290', '2026-04-18 13:10:38.290'),
('cmo4cuzix001bs5ootfhsbdpx', 'cmnx2zirn000h4bh3irryhkrs', 'Mojokerto', 'mojo', '2026-04-18 13:10:51.993', '2026-04-18 13:10:51.993'),
('cmo4cv8ur001cs5oo3ptkzzjd', 'cmnx2zirn000h4bh3irryhkrs', 'Kediri', 'kdr', '2026-04-18 13:11:04.083', '2026-04-18 13:11:04.083'),
('cmo4cvjb6001ds5oo7sfaqg8m', 'cmnx2zirn000h4bh3irryhkrs', 'Jombang', 'jmb', '2026-04-18 13:11:17.634', '2026-04-18 13:11:17.634'),
('cmo4cvwjz001es5oo26rtswef', 'cmnx2zirn000h4bh3irryhkrs', 'Lamongan', 'lmgn', '2026-04-18 13:11:34.799', '2026-04-18 13:11:34.799'),
('cmo4cw5a1001fs5oo70j55kcd', 'cmnx2zirn000h4bh3irryhkrs', 'Malang', 'mlg', '2026-04-18 13:11:46.106', '2026-04-18 13:11:46.106'),
('cmo4cwgur001gs5oozk1rsgwf', 'cmnx2zirn000h4bh3irryhkrs', 'Pasuruan', 'psrn', '2026-04-18 13:12:01.107', '2026-04-18 13:12:01.107'),
('cmo4cwzgx001hs5oohq3v6lt1', 'cmnx2zirn000h4bh3irryhkrs', 'Probolinggo', 'prblg', '2026-04-18 13:12:25.233', '2026-04-18 13:12:25.233'),
('cmo4cxchx001is5ooyrnja03t', 'cmnx2zirn000h4bh3irryhkrs', 'Lumajang', 'lmjg', '2026-04-18 13:12:42.117', '2026-04-18 13:12:42.117'),
('cmo4cxql1001js5ooxh6s9tjv', 'cmnx2zirn000h4bh3irryhkrs', 'Jember', 'jmbr', '2026-04-18 13:13:00.373', '2026-04-18 13:13:00.373'),
('cmo4cy1dt001ks5oo0zfcx8au', 'cmnx2zirn000h4bh3irryhkrs', 'Bondowoso', 'bondo', '2026-04-18 13:13:14.369', '2026-04-18 13:13:14.369'),
('cmo4cybtv001ls5oolnxd9xxa', 'cmnx2zirn000h4bh3irryhkrs', 'Situbondo', 'stbd', '2026-04-18 13:13:27.906', '2026-04-18 13:13:27.906'),
('cmo4cypeb001ms5ooeuyth3l0', 'cmnx2zirn000h4bh3irryhkrs', 'Banyuwangi', 'banyu', '2026-04-18 13:13:45.491', '2026-04-18 13:13:45.491'),
('cmo4cz5dw001ns5oo0oyvcz6s', 'cmnx2zirn000h4bh3irryhkrs', 'Sidoarjo', 'sido', '2026-04-18 13:14:06.212', '2026-04-18 13:14:06.212'),
('cmo4czdnt001os5oovvrjta6v', 'cmnx2zirn000h4bh3irryhkrs', 'Gresik', 'gre', '2026-04-18 13:14:16.937', '2026-04-18 13:14:16.937'),
('cmo4czls4001ps5oomhwqwhwb', 'cmnx2zirn000h4bh3irryhkrs', 'Bangkalan', 'bkln', '2026-04-18 13:14:27.459', '2026-04-18 13:14:27.459'),
('cmo4czvgo001qs5oo3pvuzvv0', 'cmnx2zirn000h4bh3irryhkrs', 'Sampang', 'smpg', '2026-04-18 13:14:40.008', '2026-04-18 13:14:40.008'),
('cmo4d03os001rs5oo8cqy1uuu', 'cmnx2zirn000h4bh3irryhkrs', 'Pamekasan', 'pmksn', '2026-04-18 13:14:50.668', '2026-04-18 13:14:50.668'),
('cmo4d0ehv001ss5oomwzc73ye', 'cmnx2zirn000h4bh3irryhkrs', 'Sumenep', 'smnp', '2026-04-18 13:15:04.675', '2026-04-18 13:15:04.675'),
('cmo4d0rc5001ts5ooxbklhev6', 'cmnx2zirn000h4bh3irryhkrs', 'Madiun Kota', 'mdnk', '2026-04-18 13:15:21.317', '2026-04-18 13:15:21.317'),
('cmo4d12l6001us5oo2lbfkjs9', 'cmnx2zirn000h4bh3irryhkrs', 'Blitar Kota', 'bltrk', '2026-04-18 13:15:35.898', '2026-04-18 13:15:35.898'),
('cmo4d1fdv001vs5ooetxr0pwm', 'cmnx2zirn000h4bh3irryhkrs', 'Mojokerto Kota', 'mojok', '2026-04-18 13:15:52.483', '2026-04-18 13:15:52.483'),
('cmo4d1n9v001ws5ooakl3pp7j', 'cmnx2zirn000h4bh3irryhkrs', 'Kediri Kota', 'kdrk', '2026-04-18 13:16:02.707', '2026-04-18 13:16:02.707'),
('cmo4d1y17001xs5ooed60ied7', 'cmnx2zirn000h4bh3irryhkrs', 'Malang Kota', 'mlgk', '2026-04-18 13:16:16.651', '2026-04-18 13:16:16.651'),
('cmo4d266z001ys5oohy1n11il', 'cmnx2zirn000h4bh3irryhkrs', 'Batu', 'btu', '2026-04-18 13:16:27.227', '2026-04-18 13:17:31.589'),
('cmo4d2hlm001zs5oo4bt7h2kl', 'cmnx2zirn000h4bh3irryhkrs', 'Pasuruan Kota', 'psrnk', '2026-04-18 13:16:42.010', '2026-04-18 13:16:42.010'),
('cmo4d2u1e0020s5oofk8btmfu', 'cmnx2zirn000h4bh3irryhkrs', 'Probolinggo Kota', 'prbk', '2026-04-18 13:16:58.130', '2026-04-18 13:16:58.130'),
('cmo4d33vu0021s5oob18i5jtq', 'cmnx2zirn000h4bh3irryhkrs', 'Surabaya', 'sby', '2026-04-18 13:17:10.891', '2026-04-18 13:17:10.891'),
('cmo4d5kfq0022s5oox4f49i3c', 'cmnx2z87s000g4bh3sdq9fhd2', 'Yogyakarta', 'yogya', '2026-04-18 13:19:05.654', '2026-04-18 13:19:05.654'),
('cmo4d5re00023s5oou5nn1jd4', 'cmnx2z87s000g4bh3sdq9fhd2', 'Sleman', 'sle', '2026-04-18 13:19:14.664', '2026-04-18 13:19:14.664'),
('cmo4d66150024s5oo9sc2y2y6', 'cmnx2z87s000g4bh3sdq9fhd2', 'Gunung Kidul', 'gngkdl', '2026-04-18 13:19:33.641', '2026-04-18 13:19:33.641'),
('cmo4d6gog0025s5ookwxhx2cv', 'cmnx2z87s000g4bh3sdq9fhd2', 'Kulon Progo', 'klnprg', '2026-04-18 13:19:47.441', '2026-04-18 13:19:47.441'),
('cmo4d6pqy0026s5oo1zs7l7x3', 'cmnx2z87s000g4bh3sdq9fhd2', 'Bantul', 'btl', '2026-04-18 13:19:59.192', '2026-04-18 13:19:59.192'),
('cmo4d7j100027s5oovfs5gbz5', 'cmnx2ylr0000d4bh3nto9a0ev', 'Lebak', 'lbk', '2026-04-18 13:20:37.140', '2026-04-18 13:20:37.140'),
('cmo4d7uag0028s5oonh9s6eqd', 'cmnx2ylr0000d4bh3nto9a0ev', 'Pandeglang', 'pdglg', '2026-04-18 13:20:51.737', '2026-04-18 13:20:51.737'),
('cmo4d80ga0029s5ooox63ug2i', 'cmnx2ylr0000d4bh3nto9a0ev', 'Serang', 'srg', '2026-04-18 13:20:59.722', '2026-04-18 13:20:59.722'),
('cmo4d8aey002as5oohznv2c1g', 'cmnx2ylr0000d4bh3nto9a0ev', 'Tangerang', 'tgr', '2026-04-18 13:21:12.635', '2026-04-18 13:21:12.635'),
('cmo4d8orh002bs5oocmai8inq', 'cmnx2ylr0000d4bh3nto9a0ev', 'Cilegon', 'clgn', '2026-04-18 13:21:31.228', '2026-04-18 13:21:31.228'),
('cmo4d8wa9002cs5oo15y41euv', 'cmnx2ylr0000d4bh3nto9a0ev', 'Serang Kota', 'srgk', '2026-04-18 13:21:40.977', '2026-04-18 13:21:40.977'),
('cmo4d98wb002ds5oo0q35sjcc', 'cmnx2ylr0000d4bh3nto9a0ev', 'Tangerang Kota', 'trgk', '2026-04-18 13:21:57.323', '2026-04-18 13:21:57.323'),
('cmo4d9lhf002es5oo18xbd2ya', 'cmnx2ylr0000d4bh3nto9a0ev', 'Tangerang Selatan', 'tangsel', '2026-04-18 13:22:13.635', '2026-04-18 13:22:13.635'),
('cmo4daj7m002fs5oo157knwxa', 'cmnx2yd5h000c4bh3acnt1c1r', 'Jakarta Pusat', 'jakpus', '2026-04-18 13:22:57.346', '2026-04-18 13:22:57.346'),
('cmo4das82002gs5oopyuiup5b', 'cmnx2yd5h000c4bh3acnt1c1r', 'Jakarta Utara', 'jakut', '2026-04-18 13:23:09.027', '2026-04-18 13:23:09.027'),
('cmo4dazog002hs5ookkiz3p7i', 'cmnx2yd5h000c4bh3acnt1c1r', 'Jakarta Selatan', 'jaksel', '2026-04-18 13:23:18.689', '2026-04-18 13:23:18.689'),
('cmo4db91z002is5ooqerdjlzf', 'cmnx2yd5h000c4bh3acnt1c1r', 'Jakarta Timur', 'jaktim', '2026-04-18 13:23:30.840', '2026-04-18 13:23:30.840'),
('cmo4dbhgp002js5oohchbgs2u', 'cmnx2yd5h000c4bh3acnt1c1r', 'Jakarta Barat', 'jakbar', '2026-04-18 13:23:41.737', '2026-04-18 13:23:41.737'),
('cmo4dbwqa002ks5oorbm3t1u5', 'cmnx2yd5h000c4bh3acnt1c1r', 'Kepulauan Seribu', 'seribu', '2026-04-18 13:24:01.522', '2026-04-18 13:24:01.522'),
('cmo4djuor002ls5oocvu1r7j9', 'cmnx300as000i4bh3cfftoq3f', 'Badung', 'bad', '2026-04-18 13:30:12.121', '2026-04-18 13:30:12.121'),
('cmo4dk90r002ms5oomzsjkm40', 'cmnx300as000i4bh3cfftoq3f', 'Bangli', 'bgli', '2026-04-18 13:30:30.699', '2026-04-18 13:30:30.699'),
('cmo4dkjts002ns5oo8xgx9erm', 'cmnx300as000i4bh3cfftoq3f', 'Buleleng', 'bllg', '2026-04-18 13:30:44.704', '2026-04-18 13:30:44.704'),
('cmo4dksar002os5oo6un0oqp8', 'cmnx300as000i4bh3cfftoq3f', 'Gianyar', 'gia', '2026-04-18 13:30:55.683', '2026-04-18 13:30:55.683'),
('cmo4dmo1r002ps5oo2m9vlvwp', 'cmnx300as000i4bh3cfftoq3f', 'Jembrana', 'jembra', '2026-04-18 13:32:23.487', '2026-04-18 13:32:23.487'),
('cmo4dn3ay002qs5oo3yaupilk', 'cmnx300as000i4bh3cfftoq3f', 'Karangasem', 'krngasm', '2026-04-18 13:32:43.258', '2026-04-18 13:32:43.258'),
('cmo4dnb4m002rs5oo61m8t1wg', 'cmnx300as000i4bh3cfftoq3f', 'Klungkung', 'klu', '2026-04-18 13:32:53.398', '2026-04-18 13:32:53.398'),
('cmo4dnjwp002ss5ooz23tknh5', 'cmnx300as000i4bh3cfftoq3f', 'Tabanan', 'tbnn', '2026-04-18 13:33:04.777', '2026-04-18 13:33:04.777'),
('cmo4dnsht002ts5oo0tek11q3', 'cmnx300as000i4bh3cfftoq3f', 'Denpasar', 'dnpsr', '2026-04-18 13:33:15.905', '2026-04-18 13:33:15.905'),
('cmo4e0ur7002us5ooe8swl1o5', 'cmnx2qgag000b4bh3kp6llhzu', 'Bandar Lampung', 'bdrlmp', '2026-04-18 13:43:25.360', '2026-04-18 13:43:25.360'),
('cmo4e15l1002vs5oo3d37mmn0', 'cmnx2qgag000b4bh3kp6llhzu', 'Metro', 'mtr', '2026-04-18 13:43:39.398', '2026-04-18 13:43:39.398'),
('cmo4e1iv3002ws5oouiy8mfsg', 'cmnx2qgag000b4bh3kp6llhzu', 'Lampung Barat', 'lambar', '2026-04-18 13:43:56.607', '2026-04-18 13:43:56.607'),
('cmo4e1vdp002xs5ooim88bk3p', 'cmnx2qgag000b4bh3kp6llhzu', 'Lampung Selatan', 'lamsel', '2026-04-18 13:44:12.830', '2026-04-18 13:44:12.830'),
('cmo4e27db002ys5oots96msz1', 'cmnx2qgag000b4bh3kp6llhzu', 'Lampung Tengah', 'lamteng', '2026-04-18 13:44:28.367', '2026-04-18 13:44:28.367'),
('cmo4e2lpg002zs5oonefvxyb4', 'cmnx2qgag000b4bh3kp6llhzu', 'Lampung Timur', 'lamtim', '2026-04-18 13:44:46.948', '2026-04-18 13:44:46.948'),
('cmo4e2wou0030s5oowrgo0hbj', 'cmnx2qgag000b4bh3kp6llhzu', 'Lampung Utara', 'lamut', '2026-04-18 13:45:01.182', '2026-04-18 13:45:01.182'),
('cmo4e36lr0031s5oogeox9sh7', 'cmnx2qgag000b4bh3kp6llhzu', 'Mesuji', 'mesu', '2026-04-18 13:45:14.031', '2026-04-18 13:45:14.031'),
('cmo4e3khq0032s5oop84yrs4a', 'cmnx2qgag000b4bh3kp6llhzu', 'Pesawaran', 'pswrn', '2026-04-18 13:45:32.030', '2026-04-18 13:45:32.030'),
('cmo4e40qo0033s5oow5l819s5', 'cmnx2qgag000b4bh3kp6llhzu', 'Pesisir Barat', 'psbrt', '2026-04-18 13:45:53.088', '2026-04-18 13:45:53.088'),
('cmo4e4b190034s5oo8fy7v82c', 'cmnx2qgag000b4bh3kp6llhzu', 'Pringsewu', 'prsw', '2026-04-18 13:46:06.429', '2026-04-18 13:46:06.429'),
('cmo4e4jzs0035s5oo61d88qrq', 'cmnx2qgag000b4bh3kp6llhzu', 'Tanggamus', 'tgmus', '2026-04-18 13:46:18.040', '2026-04-18 13:46:18.040'),
('cmo4e4vko0036s5ooobcu43t1', 'cmnx2qgag000b4bh3kp6llhzu', 'Tulang Bawang', 'tlgbwg', '2026-04-18 13:46:33.048', '2026-04-18 13:46:33.048'),
('cmo4e59r40037s5oor6il0l11', 'cmnx2qgag000b4bh3kp6llhzu', 'Tulang Bawang Barat', 'tlbwgbrt', '2026-04-18 13:46:51.424', '2026-04-18 13:46:51.424'),
('cmo4e5ubq0038s5oo14rev18o', 'cmnx2qgag000b4bh3kp6llhzu', 'Way Kanan', 'wyknn', '2026-04-18 13:47:18.086', '2026-04-18 13:47:18.086'),
('cmo4ea5oo0039s5ooct6ye990', 'cmnx309l1000j4bh35ggkqo20', 'Mataram', 'mtrm', '2026-04-18 13:50:39.432', '2026-04-18 13:50:39.432'),
('cmo4ean6e003as5oomze7kxpa', 'cmnx309l1000j4bh35ggkqo20', 'Lombok Barat', 'lombar', '2026-04-18 13:51:02.102', '2026-04-18 13:51:02.102'),
('cmo4eaysf003bs5ooarpzhyed', 'cmnx309l1000j4bh35ggkqo20', 'Lombok Tengah', 'lomteng', '2026-04-18 13:51:17.151', '2026-04-18 13:51:17.151'),
('cmo4eb8xm003cs5ooext5mp3z', 'cmnx309l1000j4bh35ggkqo20', 'Lombok Timur', 'lomtim', '2026-04-18 13:51:30.299', '2026-04-18 13:51:30.299'),
('cmo4ebkis003ds5oobk6idvon', 'cmnx309l1000j4bh35ggkqo20', 'Lombok Utara', 'lomut', '2026-04-18 13:51:45.316', '2026-04-18 13:51:45.316'),
('cmo4ebs4a003es5oo0fbqwtfn', 'cmnx309l1000j4bh35ggkqo20', 'Bima', 'bma', '2026-04-18 13:51:55.162', '2026-04-18 13:51:55.162'),
('cmo4ec11l003fs5oo133ju2j5', 'cmnx309l1000j4bh35ggkqo20', 'Sumbawa', 'smbwa', '2026-04-18 13:52:06.729', '2026-04-18 13:52:06.729'),
('cmo4ececk003gs5ooygtj2cwo', 'cmnx309l1000j4bh35ggkqo20', 'Sumbawa Barat', 'smbrt', '2026-04-18 13:52:23.972', '2026-04-18 13:52:23.972'),
('cmo4ecmbp003hs5ooqofir2pd', 'cmnx309l1000j4bh35ggkqo20', 'Dompu', 'dmpu', '2026-04-18 13:52:34.309', '2026-04-18 13:52:34.309'),
('cmo4ecwfg003is5oowzixn87s', 'cmnx309l1000j4bh35ggkqo20', 'Bima Kota', 'bmak', '2026-04-18 13:52:47.403', '2026-04-18 13:52:47.403'),
('cmo4ee9ly003js5oos9kzcd8b', 'cmnx30gs3000k4bh3a0g3jc54', 'Alor', 'alr', '2026-04-18 13:53:51.142', '2026-04-18 13:53:51.142'),
('cmo4eekjn003ks5oo642c8cd6', 'cmnx30gs3000k4bh3a0g3jc54', 'Kupang', 'kpg', '2026-04-18 13:54:05.316', '2026-04-18 13:54:05.316'),
('cmo4eer0c003ls5ooqcjd1tia', 'cmnx30gs3000k4bh3a0g3jc54', 'Belu', 'blu', '2026-04-18 13:54:13.691', '2026-04-18 13:54:13.691'),
('cmo4eexw9003ms5oo130znwot', 'cmnx30gs3000k4bh3a0g3jc54', 'Ende', 'end', '2026-04-18 13:54:22.618', '2026-04-18 13:54:22.618'),
('cmo4ef9xa003ns5oogvo8coc8', 'cmnx30gs3000k4bh3a0g3jc54', 'Flores Timur', 'flstm', '2026-04-18 13:54:38.206', '2026-04-18 13:54:38.206'),
('cmo4efkm3003os5oopa54a6ec', 'cmnx30gs3000k4bh3a0g3jc54', 'Kupang Kota', 'kpgk', '2026-04-18 13:54:52.060', '2026-04-18 13:54:52.060'),
('cmo4eful9003ps5ooxm1bj2ek', 'cmnx30gs3000k4bh3a0g3jc54', 'Lembata', 'lmbt', '2026-04-18 13:55:04.989', '2026-04-18 13:55:04.989'),
('cmo4eg4c5003qs5oo23teytcw', 'cmnx30gs3000k4bh3a0g3jc54', 'Manggarai', 'mgri', '2026-04-18 13:55:17.622', '2026-04-18 13:55:17.622'),
('cmo4egkcu003rs5oo4ncr0f9h', 'cmnx30gs3000k4bh3a0g3jc54', 'Manggarai Barat', 'mgribr', '2026-04-18 13:55:38.382', '2026-04-18 13:55:38.382'),
('cmo4egxth003ss5oo80swycbq', 'cmnx30gs3000k4bh3a0g3jc54', 'Manggarai Timur', 'mgritm', '2026-04-18 13:55:55.829', '2026-04-18 13:55:55.829'),
('cmo4eh89z003ts5oos6g1wdbs', 'cmnx30gs3000k4bh3a0g3jc54', 'Nagekeo', 'nage', '2026-04-18 13:56:09.383', '2026-04-18 13:56:09.383'),
('cmo4eok42003us5oo1okzvc9z', 'cmnx30gs3000k4bh3a0g3jc54', 'Ngada', 'ngda', '2026-04-18 14:01:51.292', '2026-04-18 14:01:51.292'),
('cmo4ep3rh003vs5ooubstvpnx', 'cmnx30gs3000k4bh3a0g3jc54', 'Rote Ndao', 'rtend', '2026-04-18 14:02:16.781', '2026-04-18 14:02:16.781'),
('cmo4epp1b003ws5oophfm84ny', 'cmnx30gs3000k4bh3a0g3jc54', 'Sabu Raijua', 'sbrju', '2026-04-18 14:02:44.351', '2026-04-18 14:02:44.351'),
('cmo4epx44003xs5oo7aqj1rg1', 'cmnx30gs3000k4bh3a0g3jc54', 'Sikka', 'ska', '2026-04-18 14:02:54.820', '2026-04-18 14:02:54.820'),
('cmo4eq7l9003ys5oohvg5lbi8', 'cmnx30gs3000k4bh3a0g3jc54', 'Sumba Barat', 'smbrt', '2026-04-18 14:03:08.396', '2026-04-18 14:03:08.396'),
('cmo4eqme4003zs5oozqxme4x8', 'cmnx30gs3000k4bh3a0g3jc54', 'Sumba Barat Daya', 'smbdya', '2026-04-18 14:03:27.580', '2026-04-18 14:03:27.580'),
('cmo4eqz220040s5ooy1sm1ez3', 'cmnx30gs3000k4bh3a0g3jc54', 'Sumba Tengah', 'smtgh', '2026-04-18 14:03:43.994', '2026-04-18 14:03:43.994'),
('cmo4er72e0041s5oocmkcxvci', 'cmnx30gs3000k4bh3a0g3jc54', 'Sumba Timur', 'smtmr', '2026-04-18 14:03:54.374', '2026-04-18 14:03:54.374'),
('cmo4ern9q0042s5oobac0yjdm', 'cmnx30gs3000k4bh3a0g3jc54', 'Timor Tengah Selatan', 'timtengsel', '2026-04-18 14:04:15.374', '2026-04-18 14:04:15.374'),
('cmo4es8300043s5oosjcpcggj', 'cmnx30gs3000k4bh3a0g3jc54', 'Timor Tengah Utara', 'timtengut', '2026-04-18 14:04:42.348', '2026-04-18 14:04:42.348'),
('cmo4eslzp0044s5oovrlw7h2n', 'cmnx30gs3000k4bh3a0g3jc54', 'Malaka', 'mlk', '2026-04-18 14:05:00.373', '2026-04-18 14:05:00.373'),
('cmo4ezkeu0046s5oo45xsornr', 'cmnx2lxz800024bh3usmdxvs9', 'Banda Aceh', 'bndach', '2026-04-18 14:10:24.918', '2026-04-18 14:10:24.918'),
('cmo4f01lo0047s5oo03brbfyz', 'cmnx2lxz800024bh3usmdxvs9', 'Langsa', 'lnsa', '2026-04-18 14:10:47.195', '2026-04-18 14:10:47.195'),
('cmo4f0hc50048s5oo37a1laxx', 'cmnx2lxz800024bh3usmdxvs9', 'Lhokseumawe', 'lho', '2026-04-18 14:11:07.589', '2026-04-18 14:11:07.589'),
('cmo4f0pcv0049s5oos7qfd4zs', 'cmnx2lxz800024bh3usmdxvs9', 'Sabang', 'sab', '2026-04-18 14:11:17.983', '2026-04-18 14:11:17.983'),
('cmo4f0znw004as5oougoimnh4', 'cmnx2lxz800024bh3usmdxvs9', 'Subussalam', 'sbsslm', '2026-04-18 14:11:31.340', '2026-04-18 14:11:31.340'),
('cmo4f1afx004bs5oomh124zi4', 'cmnx2lxz800024bh3usmdxvs9', 'Aceh Barat', 'acbar', '2026-04-18 14:11:45.309', '2026-04-18 14:11:45.309'),
('cmo4f1mm5004cs5oodj00ixjk', 'cmnx2lxz800024bh3usmdxvs9', 'Aceh Barat Daya', 'acbd', '2026-04-18 14:12:01.085', '2026-04-18 14:12:01.085'),
('cmo4f1z2l004ds5ooaaciyxle', 'cmnx2lxz800024bh3usmdxvs9', 'Aceh Besar', 'achbsr', '2026-04-18 14:12:17.229', '2026-04-18 14:12:17.229'),
('cmo4f28x0004es5oou2htohtv', 'cmnx2lxz800024bh3usmdxvs9', 'Aceh Jaya', 'acjy', '2026-04-18 14:12:29.988', '2026-04-18 14:12:29.988'),
('cmo4f2k3p004fs5oopyhv2lk8', 'cmnx2lxz800024bh3usmdxvs9', 'Aceh Selatan', 'acsel', '2026-04-18 14:12:44.485', '2026-04-18 14:12:44.485'),
('cmo4f2ugi004gs5oopuq0x71l', 'cmnx2lxz800024bh3usmdxvs9', 'Aceh Singkil', 'acskl', '2026-04-18 14:12:57.907', '2026-04-18 14:12:57.907'),
('cmo4f37ws004hs5oovixl9zyn', 'cmnx2lxz800024bh3usmdxvs9', 'Aceh Tamiang', 'actmg', '2026-04-18 14:13:15.340', '2026-04-18 14:13:15.340'),
('cmo4f3jb8004is5ooif4v0rwu', 'cmnx2lxz800024bh3usmdxvs9', 'Aceh Tengah', 'acteng', '2026-04-18 14:13:30.116', '2026-04-18 14:13:30.116'),
('cmo4f3tqv004js5oorsaz0bf2', 'cmnx2lxz800024bh3usmdxvs9', 'Aceh Tenggara', 'actgr', '2026-04-18 14:13:43.639', '2026-04-18 14:13:43.639'),
('cmo4f421o004ks5oo8dlbiyx6', 'cmnx2lxz800024bh3usmdxvs9', 'Aceh Timur', 'actim', '2026-04-18 14:13:54.397', '2026-04-18 14:13:54.397'),
('cmo4f4bx6004ls5oocjghw15w', 'cmnx2lxz800024bh3usmdxvs9', 'Aceh Utara', 'acut', '2026-04-18 14:14:07.194', '2026-04-18 14:14:07.194'),
('cmo4f4oly004ms5oogj9pcv2z', 'cmnx2lxz800024bh3usmdxvs9', 'Bener Meriah', 'bnrmrh', '2026-04-18 14:14:23.637', '2026-04-18 14:14:23.637'),
('cmo4f4yx1004ns5oozdy2upcu', 'cmnx2lxz800024bh3usmdxvs9', 'Bireuen', 'brn', '2026-04-18 14:14:36.998', '2026-04-18 14:14:36.998'),
('cmo4f5iro004os5ooy9f8nkau', 'cmnx2lxz800024bh3usmdxvs9', 'Gayo Lues', 'gyls', '2026-04-18 14:15:02.724', '2026-04-18 14:15:02.724'),
('cmo4f5tal004ps5ookkubuuhx', 'cmnx2lxz800024bh3usmdxvs9', 'Nagan Raya', 'ngnry', '2026-04-18 14:15:16.366', '2026-04-18 14:15:16.366'),
('cmo4f6386004qs5oodss7e9tq', 'cmnx2lxz800024bh3usmdxvs9', 'Pidie', 'pid', '2026-04-18 14:15:29.237', '2026-04-18 14:15:29.237'),
('cmo4f6czf004rs5oo8w01yi8h', 'cmnx2lxz800024bh3usmdxvs9', 'Pidie Jaya', 'pdjy', '2026-04-18 14:15:41.883', '2026-04-18 14:15:41.883'),
('cmo4f6wiw004ss5oomuf4b2cj', 'cmnx2lxz800024bh3usmdxvs9', 'Simeulue', 'smel', '2026-04-18 14:16:07.208', '2026-04-18 14:16:07.208'),
('cmo4f8u12004ts5ooew0wuiyg', 'cmnx2q5n5000a4bh3daisrwm2', 'Bangka', 'bnka', '2026-04-18 14:17:37.286', '2026-04-18 14:17:37.286'),
('cmo4f966t004us5ooyiq4oyvg', 'cmnx2q5n5000a4bh3daisrwm2', 'Bangka Barat', 'bnkbar', '2026-04-18 14:17:53.044', '2026-04-18 14:17:53.044'),
('cmo4f9glx004vs5oow5uyhfo5', 'cmnx2q5n5000a4bh3daisrwm2', 'Bangka Tengah', 'bnktgh', '2026-04-18 14:18:06.550', '2026-04-18 14:18:06.550'),
('cmo4f9qqk004ws5ooq5atrnp2', 'cmnx2q5n5000a4bh3daisrwm2', 'Bangka Selatan', 'bnksel', '2026-04-18 14:18:19.676', '2026-04-18 14:18:19.676'),
('cmo4fa3ca004xs5ooyt0npe8v', 'cmnx2q5n5000a4bh3daisrwm2', 'Pangkalpinang', 'pngklpg', '2026-04-18 14:18:36.010', '2026-04-18 14:18:36.010'),
('cmo4fah8n004ys5oo1259xa99', 'cmnx2q5n5000a4bh3daisrwm2', 'Belitung', 'bltg', '2026-04-18 14:18:54.022', '2026-04-18 14:18:54.022'),
('cmo4fasua004zs5ooy0pvtx3s', 'cmnx2q5n5000a4bh3daisrwm2', 'Belitung Timur', 'bltmr', '2026-04-18 14:19:09.058', '2026-04-18 14:19:09.058'),
('cmo4fbz6e0050s5oo4mn1pp3r', 'cmnx2o1wf00074bh3cggan4ho', 'Bengkulu Selatan', 'bklsel', '2026-04-18 14:20:03.926', '2026-04-18 14:20:03.926'),
('cmo4fc8f90051s5ookk48tt7x', 'cmnx2o1wf00074bh3cggan4ho', 'Bengkulu Tengah', 'bkltgh', '2026-04-18 14:20:15.910', '2026-04-18 14:20:15.910'),
('cmo4fcjr90052s5oo1wnblz2c', 'cmnx2o1wf00074bh3cggan4ho', 'Bengkulu Utara', 'bklut', '2026-04-18 14:20:30.597', '2026-04-18 14:20:30.597'),
('cmo4fct580053s5ooargxvqyz', 'cmnx2o1wf00074bh3cggan4ho', 'Kaur', 'kur', '2026-04-18 14:20:42.764', '2026-04-18 14:20:42.764'),
('cmo4fd4ml0054s5oojs7o4wr3', 'cmnx2o1wf00074bh3cggan4ho', 'Kepahiang', 'kphg', '2026-04-18 14:20:57.645', '2026-04-18 14:20:57.645'),
('cmo4fdfid0055s5oom4bwqazz', 'cmnx2o1wf00074bh3cggan4ho', 'Lebong', 'lbg', '2026-04-18 14:21:11.749', '2026-04-18 14:21:11.749'),
('cmo4fdqub0056s5oox4rein4k', 'cmnx2o1wf00074bh3cggan4ho', 'Mukomuko', 'mkmk', '2026-04-18 14:21:26.435', '2026-04-18 14:21:26.435'),
('cmo4fe5nf0057s5oovda84aam', 'cmnx2o1wf00074bh3cggan4ho', 'Rejang Lebong', 'rjlbg', '2026-04-18 14:21:45.627', '2026-04-18 14:21:45.627'),
('cmo4fef640058s5oobutd9slb', 'cmnx2o1wf00074bh3cggan4ho', 'Seluma', 'slma', '2026-04-18 14:21:57.964', '2026-04-18 14:21:57.964'),
('cmo4feq050059s5oofc72ate9', 'cmnx2o1wf00074bh3cggan4ho', 'Bengkulu Kota', 'bklk', '2026-04-18 14:22:12.005', '2026-04-18 14:22:12.005'),
('cmo4ffm9r005as5oophrlfdum', 'cmnx2prmg00094bh34ucjuste', 'Batanghari', 'btghr', '2026-04-18 14:22:53.823', '2026-04-18 14:22:53.823'),
('cmo4ffuj8005bs5ooxtt6aw43', 'cmnx2prmg00094bh34ucjuste', 'Bungo', 'bgo', '2026-04-18 14:23:04.532', '2026-04-18 14:23:04.532'),
('cmo4fg2dm005cs5oolncl36v7', 'cmnx2prmg00094bh34ucjuste', 'Kerinci', 'krc', '2026-04-18 14:23:14.698', '2026-04-18 14:23:14.698'),
('cmo4fgb61005ds5oo1kph9l71', 'cmnx2prmg00094bh34ucjuste', 'Merangin', 'mrgn', '2026-04-18 14:23:26.090', '2026-04-18 14:23:26.090'),
('cmo4fgptp005es5oo4n96ywws', 'cmnx2prmg00094bh34ucjuste', 'Muaro Jambi', 'mrjmb', '2026-04-18 14:23:45.085', '2026-04-18 14:23:45.085'),
('cmo4fgzar005fs5oon6e44ho7', 'cmnx2prmg00094bh34ucjuste', 'Sarolangun', 'saro', '2026-04-18 14:23:57.363', '2026-04-18 14:23:57.363'),
('cmo4fhblp005gs5oofam9besx', 'cmnx2prmg00094bh34ucjuste', 'Tanjung Jabung Barat', 'tjb', '2026-04-18 14:24:13.308', '2026-04-18 14:24:13.308'),
('cmo4fhs2s005hs5oozlcfxi3i', 'cmnx2prmg00094bh34ucjuste', 'Tanjung Jabung Timur', 'tjt', '2026-04-18 14:24:34.660', '2026-04-18 14:24:34.660'),
('cmo4fi1yq005is5oonc0xy3pl', 'cmnx2prmg00094bh34ucjuste', 'Tebo', 'tbo', '2026-04-18 14:24:47.475', '2026-04-18 14:24:47.475'),
('cmo4ficc3005js5ooizx80hvt', 'cmnx2prmg00094bh34ucjuste', 'Jambi', 'jmb', '2026-04-18 14:25:00.915', '2026-04-18 14:25:00.915'),
('cmo4filne005ks5oof8vxn1my', 'cmnx2prmg00094bh34ucjuste', 'Sungai Penuh', 'spnh', '2026-04-18 14:25:12.987', '2026-04-18 14:25:12.987'),
('cmo4g6d6x005ls5ootqj92hi7', 'cmnx313uz000l4bh3b2drre6p', 'Bengkayang', 'bkyg', '2026-04-18 14:43:41.767', '2026-04-18 14:43:41.767'),
('cmo4g7b5z005ms5ootytiz0b7', 'cmnx313uz000l4bh3b2drre6p', 'Kapuas Hulu', 'kpshl', '2026-04-18 14:44:25.799', '2026-04-18 14:44:25.799'),
('cmo4g7rkt005ns5oonit831r8', 'cmnx313uz000l4bh3b2drre6p', 'Kayong Utara', 'kayut', '2026-04-18 14:44:47.069', '2026-04-18 14:44:47.069'),
('cmo4g81xw005os5oogh3hcoh2', 'cmnx313uz000l4bh3b2drre6p', 'Ketapang', 'ktpg', '2026-04-18 14:45:00.500', '2026-04-18 14:45:00.500'),
('cmo4g8c3o005ps5oookes4pkk', 'cmnx313uz000l4bh3b2drre6p', 'Kubu Raya', 'kbry', '2026-04-18 14:45:13.668', '2026-04-18 14:45:13.668'),
('cmo4g8kb9005qs5ookgfzvin3', 'cmnx313uz000l4bh3b2drre6p', 'Landak', 'ldk', '2026-04-18 14:45:24.310', '2026-04-18 14:45:24.310'),
('cmo4g8u0o005rs5oom8gn4aad', 'cmnx313uz000l4bh3b2drre6p', 'Melawi', 'mlwi', '2026-04-18 14:45:36.889', '2026-04-18 14:45:36.889'),
('cmo4g94f3005ss5ooeodmdc7m', 'cmnx313uz000l4bh3b2drre6p', 'Mempawah', 'mpwh', '2026-04-18 14:45:50.368', '2026-04-18 14:45:50.368'),
('cmo4g9bee005ts5oo9qgtpzuq', 'cmnx313uz000l4bh3b2drre6p', 'Sambas', 'sbs', '2026-04-18 14:45:59.414', '2026-04-18 14:45:59.414'),
('cmo4g9m4v005us5oop9cwhf1x', 'cmnx313uz000l4bh3b2drre6p', 'Sanggau', 'sgu', '2026-04-18 14:46:13.327', '2026-04-18 14:46:13.327'),
('cmo4g9y38005vs5ooqxb674bi', 'cmnx313uz000l4bh3b2drre6p', 'Sekadau', 'skdu', '2026-04-18 14:46:28.820', '2026-04-18 14:46:28.820'),
('cmo4ga602005ws5ook0h4a4fc', 'cmnx313uz000l4bh3b2drre6p', 'Sintang', 'stg', '2026-04-18 14:46:39.074', '2026-04-18 14:46:39.074'),
('cmo4gagil005xs5ooiykak8wa', 'cmnx313uz000l4bh3b2drre6p', 'Pontianak', 'ponti', '2026-04-18 14:46:52.700', '2026-04-18 14:46:52.700'),
('cmo4gaswu005ys5ooiosqee50', 'cmnx313uz000l4bh3b2drre6p', 'Singkawang', 'skwg', '2026-04-18 14:47:08.766', '2026-04-18 14:47:08.766'),
('cmo4gd3hr005zs5oocjhobkul', 'cmnx325y3000n4bh3jg9buy9o', 'Barito Selatan', 'brtsel', '2026-04-18 14:48:55.791', '2026-04-18 14:48:55.791'),
('cmo4gdhxr0060s5oodjqs100o', 'cmnx325y3000n4bh3jg9buy9o', 'Barito Timur', 'brttim', '2026-04-18 14:49:14.511', '2026-04-18 14:49:14.511'),
('cmo4gdswf0061s5oox9up7ylo', 'cmnx325y3000n4bh3jg9buy9o', 'Barito Utara', 'brtut', '2026-04-18 14:49:28.720', '2026-04-18 14:49:28.720'),
('cmo4ge7rj0062s5oo9ckf6jpf', 'cmnx325y3000n4bh3jg9buy9o', 'Gunung Mas', 'gngms', '2026-04-18 14:49:47.983', '2026-04-18 14:49:47.983'),
('cmo4geg740063s5ooai5wjgqa', 'cmnx325y3000n4bh3jg9buy9o', 'Kapuas', 'kps', '2026-04-18 14:49:58.913', '2026-04-18 14:49:58.913'),
('cmo4ger080064s5ood1ph2ubl', 'cmnx325y3000n4bh3jg9buy9o', 'Katingan', 'ktgn', '2026-04-18 14:50:12.920', '2026-04-18 14:50:12.920'),
('cmo4gf8s60065s5oomfpl4kin', 'cmnx325y3000n4bh3jg9buy9o', 'Kotawaringin Barat', 'ktwrbrt', '2026-04-18 14:50:35.958', '2026-04-18 14:50:35.958'),
('cmo4gfmnr0066s5oo7463rwn5', 'cmnx325y3000n4bh3jg9buy9o', 'Kotawaringin Timur', 'ktwrtim', '2026-04-18 14:50:53.942', '2026-04-18 14:50:53.942'),
('cmo4gfxk50067s5oopxomgq6j', 'cmnx325y3000n4bh3jg9buy9o', 'Lamandau', 'lmdu', '2026-04-18 14:51:08.070', '2026-04-18 14:51:08.070'),
('cmo4ggawf0068s5oo30ur3203', 'cmnx325y3000n4bh3jg9buy9o', 'Murung Raya', 'mrgry', '2026-04-18 14:51:25.359', '2026-04-18 14:51:25.359'),
('cmo4ggq9l0069s5oo8qmnewoi', 'cmnx325y3000n4bh3jg9buy9o', 'Pulang Pisau', 'plgps', '2026-04-18 14:51:45.273', '2026-04-18 14:51:45.273'),
('cmo4gh0xb006as5oomud5qmni', 'cmnx325y3000n4bh3jg9buy9o', 'Seruyan', 'sryn', '2026-04-18 14:51:59.087', '2026-04-18 14:51:59.087'),
('cmo4gh9vq006bs5oolh065wpt', 'cmnx325y3000n4bh3jg9buy9o', 'Sukamara', 'skmr', '2026-04-18 14:52:10.694', '2026-04-18 14:52:10.694'),
('cmo4ghldy006cs5oornci7a08', 'cmnx325y3000n4bh3jg9buy9o', 'Palangka Raya', 'plkry', '2026-04-18 14:52:25.606', '2026-04-18 14:52:25.606'),
('cmo4gjo90006ds5oosg87tu08', 'cmnx335ly000p4bh3ofygtfe4', 'Banjarmasin', 'bjrmsn', '2026-04-18 14:54:02.628', '2026-04-18 14:54:02.628'),
('cmo4gjx9f006es5oodbgbsfbd', 'cmnx335ly000p4bh3ofygtfe4', 'Banjarbaru', 'bjrbr', '2026-04-18 14:54:14.307', '2026-04-18 14:54:14.307'),
('cmo4gkgq0006fs5ooqj2bdazr', 'cmnx335ly000p4bh3ofygtfe4', 'Balangan', 'blngn', '2026-04-18 14:54:39.528', '2026-04-18 14:54:39.528'),
('cmo4gkojm006gs5oo8ki5ylvc', 'cmnx335ly000p4bh3ofygtfe4', 'Banjar', 'bjr', '2026-04-18 14:54:49.666', '2026-04-18 14:54:49.666'),
('cmo4gl2e0006hs5oozwbzvveu', 'cmnx335ly000p4bh3ofygtfe4', 'Barito Kuala', 'brtkla', '2026-04-18 14:55:07.608', '2026-04-18 14:55:07.608'),
('cmo4glfkc006is5oo9xz6xa9u', 'cmnx335ly000p4bh3ofygtfe4', 'Hulu Sungai Selatan', 'hss', '2026-04-18 14:55:24.684', '2026-04-18 14:55:24.684'),
('cmo4glro4006js5ooutd72ftg', 'cmnx335ly000p4bh3ofygtfe4', 'Hulu Sungai Tengah', 'hst', '2026-04-18 14:55:40.372', '2026-04-18 14:55:40.372'),
('cmo4gm3az006ks5oojrkcx2hv', 'cmnx335ly000p4bh3ofygtfe4', 'Hulu Sungai Utara', 'hsu', '2026-04-18 14:55:55.451', '2026-04-18 14:55:55.451'),
('cmo4gmf5j006ls5oo0mpmsdyl', 'cmnx335ly000p4bh3ofygtfe4', 'Kotabaru', 'ktbr', '2026-04-18 14:56:10.807', '2026-04-18 14:56:10.807'),
('cmo4gmqpo006ms5oozze28gor', 'cmnx335ly000p4bh3ofygtfe4', 'Tabalong', 'tblg', '2026-04-18 14:56:25.788', '2026-04-18 14:56:25.788'),
('cmo4gn23x006ns5oou1pg41df', 'cmnx335ly000p4bh3ofygtfe4', 'Tanah Bumbu', 'tnbu', '2026-04-18 14:56:40.557', '2026-04-18 14:56:40.557'),
('cmo4gne4i006os5ool8ptsc57', 'cmnx335ly000p4bh3ofygtfe4', 'Tanah Laut', 'tnl', '2026-04-18 14:56:56.129', '2026-04-18 14:56:56.129'),
('cmo4gnnz0006ps5oor51frymf', 'cmnx335ly000p4bh3ofygtfe4', 'Tapin', 'tpn', '2026-04-18 14:57:08.893', '2026-04-18 14:57:08.893'),
('cmo4gomkd006qs5oozjohbrul', 'cmnx32dnp000o4bh3kgbm2yt2', 'Paser', 'psr', '2026-04-18 14:57:53.725', '2026-04-18 14:57:53.725'),
('cmo4goxpy006rs5ooo4nsw6y1', 'cmnx32dnp000o4bh3kgbm2yt2', 'Kutai Barat', 'ktbr', '2026-04-18 14:58:08.182', '2026-04-18 14:58:08.182'),
('cmo4gpdgm006ss5oobj7h1ny4', 'cmnx32dnp000o4bh3kgbm2yt2', 'Kutai Kartanegara', 'ktkrtn', '2026-04-18 14:58:28.582', '2026-04-18 14:58:28.582'),
('cmo4gppus006ts5oowoi8nzvq', 'cmnx32dnp000o4bh3kgbm2yt2', 'Kutai Timur', 'ktitim', '2026-04-18 14:58:44.643', '2026-04-18 14:58:44.643'),
('cmo4gpxdy006us5oouihi1h2m', 'cmnx32dnp000o4bh3kgbm2yt2', 'Berau', 'bru', '2026-04-18 14:58:54.406', '2026-04-18 14:58:54.406'),
('cmo4gqmau006vs5ooc5zezxgp', 'cmnx32dnp000o4bh3kgbm2yt2', 'Penajam Paser Utara', 'pnjpu', '2026-04-18 14:59:26.694', '2026-04-18 14:59:26.694'),
('cmo4gqx45006ws5oo9c5h2o7t', 'cmnx32dnp000o4bh3kgbm2yt2', 'Mahakam Ulu', 'mhkulu', '2026-04-18 14:59:40.709', '2026-04-18 14:59:40.709'),
('cmo4gr9la006xs5ooem6pke3a', 'cmnx32dnp000o4bh3kgbm2yt2', 'Samarinda', 'smrd', '2026-04-18 14:59:56.878', '2026-04-18 14:59:56.878'),
('cmo4grilg006ys5oo4sgz4s0k', 'cmnx32dnp000o4bh3kgbm2yt2', 'Balikpapan', 'blkppn', '2026-04-18 15:00:08.548', '2026-04-18 15:00:08.548'),
('cmo4gru1j006zs5oo5utnm0ra', 'cmnx32dnp000o4bh3kgbm2yt2', 'Bontang', 'bntg', '2026-04-18 15:00:23.383', '2026-04-18 15:00:23.383'),
('cmo4gss200070s5ooyfxca9on', 'cmnx33jv3000q4bh3kef7c8wv', 'Bulungan', 'bulu', '2026-04-18 15:01:07.464', '2026-04-18 15:01:07.464'),
('cmo4gt2440071s5oo9ieea34q', 'cmnx33jv3000q4bh3kef7c8wv', 'Malinau', 'mln', '2026-04-18 15:01:20.501', '2026-04-18 15:01:20.501'),
('cmo4gt9st0072s5oo2u5vrwxn', 'cmnx33jv3000q4bh3kef7c8wv', 'Nunukan', 'nnkn', '2026-04-18 15:01:30.462', '2026-04-18 15:01:30.462'),
('cmo4gtlcp0073s5oooe67cu5q', 'cmnx33jv3000q4bh3kef7c8wv', 'Tana Tidung', 'tntd', '2026-04-18 15:01:45.433', '2026-04-18 15:01:45.433'),
('cmo4gtubo0074s5oojgvavx2a', 'cmnx33jv3000q4bh3kef7c8wv', 'Tarakan', 'trkn', '2026-04-18 15:01:57.060', '2026-04-18 15:01:57.060'),
('cmo4x5b3r00003xmsa0vy03a4', 'cmnx2nesv00054bh3j1ul926h', 'Bengkalis', 'bkls', '2026-04-18 22:38:45.871', '2026-04-18 22:38:45.871'),
('cmo4x5o4p00013xmsjy2sraak', 'cmnx2nesv00054bh3j1ul926h', 'Indragiri Hilir', 'indhlr', '2026-04-18 22:39:02.761', '2026-04-18 22:39:02.761'),
('cmo4x60x800023xms2t27aet0', 'cmnx2nesv00054bh3j1ul926h', 'Indragiri Hulu', 'indhl', '2026-04-18 22:39:19.340', '2026-04-18 22:39:19.340'),
('cmo4x698j00033xmswf4mzt8y', 'cmnx2nesv00054bh3j1ul926h', 'Kampar', 'kpr', '2026-04-18 22:39:30.115', '2026-04-18 22:39:30.115'),
('cmo4x6nb400043xmsr08cyfar', 'cmnx2nesv00054bh3j1ul926h', 'Kepulauan Meranti', 'kpmrnti', '2026-04-18 22:39:48.352', '2026-04-18 22:39:48.352'),
('cmo4x778u00053xms5685vho3', 'cmnx2nesv00054bh3j1ul926h', 'Kuantan Singingi', 'knsgg', '2026-04-18 22:40:14.190', '2026-04-18 22:40:14.190'),
('cmo4x7jdo00063xmsgwnmq8av', 'cmnx2nesv00054bh3j1ul926h', 'Pelalauan', 'plun', '2026-04-18 22:40:29.908', '2026-04-18 22:40:29.908'),
('cmo4x7yai00073xmsc9h5imxj', 'cmnx2nesv00054bh3j1ul926h', 'Rokan Hilir', 'rkhr', '2026-04-18 22:40:49.241', '2026-04-18 22:40:49.241'),
('cmo4x87kt00083xms1fq9xabi', 'cmnx2nesv00054bh3j1ul926h', 'Rokan Hulu', 'rkhl', '2026-04-18 22:41:01.277', '2026-04-18 22:41:01.277'),
('cmo4x8k2900093xmsqf6yvm8i', 'cmnx2nesv00054bh3j1ul926h', 'Siak', 'sak', '2026-04-18 22:41:17.456', '2026-04-18 22:41:17.456'),
('cmo4x8t6w000a3xms5tt6a19a', 'cmnx2nesv00054bh3j1ul926h', 'Dumai', 'dmi', '2026-04-18 22:41:29.288', '2026-04-18 22:41:29.288'),
('cmo4x92c1000b3xmsp59key4r', 'cmnx2nesv00054bh3j1ul926h', 'Pekanbaru', 'pknbr', '2026-04-18 22:41:41.137', '2026-04-18 22:41:41.137'),
('cmo4xifz5000l3xmssn3xezb8', 'cmnx2np1l00064bh3t1x4ykf7', 'Bintan', 'bin', '2026-04-18 22:48:58.721', '2026-04-18 22:48:58.721'),
('cmo4xio35000m3xmsexsqva2s', 'cmnx2np1l00064bh3t1x4ykf7', 'Karimun', 'krmn', '2026-04-18 22:49:09.234', '2026-04-18 22:49:09.234'),
('cmo4xj463000n3xmsidg7woxz', 'cmnx2np1l00064bh3t1x4ykf7', 'Kepulauan Anambas', 'kpanbs', '2026-04-18 22:49:30.075', '2026-04-18 22:49:30.075'),
('cmo4xjdrh000o3xmsl8a1025y', 'cmnx2np1l00064bh3t1x4ykf7', 'Lingga', 'lga', '2026-04-18 22:49:42.509', '2026-04-18 22:49:42.509'),
('cmo4xjnws000p3xmspig82wjb', 'cmnx2np1l00064bh3t1x4ykf7', 'Natuna', 'ntn', '2026-04-18 22:49:55.659', '2026-04-18 22:49:55.659'),
('cmo4xjye7000q3xmspmvg1usc', 'cmnx2np1l00064bh3t1x4ykf7', 'Batam', 'btm', '2026-04-18 22:50:09.247', '2026-04-18 22:50:09.247'),
('cmo4xk8fq000r3xms5bxn9909', 'cmnx2np1l00064bh3t1x4ykf7', 'Tanjungpinang', 'tjpng', '2026-04-18 22:50:22.262', '2026-04-18 22:50:22.262'),
('cmo4xlxtf000s3xmsoudroc5p', 'cmnx2md1t00034bh3123nm4op', 'Asahan', 'ashn', '2026-04-18 22:51:41.810', '2026-04-18 22:51:41.810'),
('cmo4xm9qb000t3xmse2ix0s34', 'cmnx2md1t00034bh3123nm4op', 'Batu Bara', 'btbr', '2026-04-18 22:51:57.250', '2026-04-18 22:51:57.250'),
('cmo4xmi43000u3xmsemnd6u7y', 'cmnx2md1t00034bh3123nm4op', 'Dairi', 'dar', '2026-04-18 22:52:08.116', '2026-04-18 22:52:08.116'),
('cmo4xmupf000v3xms1azejt3a', 'cmnx2md1t00034bh3123nm4op', 'Deli Serdang', 'dlsrg', '2026-04-18 22:52:24.435', '2026-04-18 22:52:24.435'),
('cmo4xnan2000w3xmsejmdsni0', 'cmnx2md1t00034bh3123nm4op', 'Humbang Hasudutan', 'hbghsdt', '2026-04-18 22:52:45.086', '2026-04-18 22:52:45.086'),
('cmo4xnkj7000x3xmsvzqfv5d1', 'cmnx2md1t00034bh3123nm4op', 'Karo', 'kro', '2026-04-18 22:52:57.907', '2026-04-18 22:52:57.907'),
('cmo4xnw0v000y3xmsv3p1w2fj', 'cmnx2md1t00034bh3123nm4op', 'Labuhanbatu', 'lbbtu', '2026-04-18 22:53:12.799', '2026-04-18 22:53:29.196'),
('cmo4xojuc000z3xmsx89yc7pw', 'cmnx2md1t00034bh3123nm4op', 'Labuhanbatu Selatan', 'lbbtsel', '2026-04-18 22:53:43.668', '2026-04-18 22:53:43.668'),
('cmo4xoy3v00103xmsodcfs7kr', 'cmnx2md1t00034bh3123nm4op', 'Labuhanbatu Utara', 'lbbtut', '2026-04-18 22:54:02.155', '2026-04-18 22:54:02.155'),
('cmo4xp7qs00113xms8k34pq1i', 'cmnx2md1t00034bh3123nm4op', 'Langkat', 'lgkt', '2026-04-18 22:54:14.644', '2026-04-18 22:54:14.644'),
('cmo4xpn5200123xmsurjl5v8d', 'cmnx2md1t00034bh3123nm4op', 'Mandailing Natal', 'mdlgntl', '2026-04-18 22:54:34.598', '2026-04-18 22:54:34.598'),
('cmo4xpuez00133xmsu79pwsp5', 'cmnx2md1t00034bh3123nm4op', 'Nias', 'nis', '2026-04-18 22:54:44.027', '2026-04-18 22:54:44.027'),
('cmo4xq3gj00143xmswdzlsmno', 'cmnx2md1t00034bh3123nm4op', 'Nias Barat', 'nisbar', '2026-04-18 22:54:55.746', '2026-04-18 22:54:55.746'),
('cmo4xqbcs00153xmswvzxyy2p', 'cmnx2md1t00034bh3123nm4op', 'Nias Selatan', 'nisel', '2026-04-18 22:55:05.980', '2026-04-18 22:55:05.980'),
('cmo4xqlu400163xmsmuferco8', 'cmnx2md1t00034bh3123nm4op', 'Nias Utara', 'nisut', '2026-04-18 22:55:19.563', '2026-04-18 22:55:19.563'),
('cmo4xqx3000173xmskgvp6w2m', 'cmnx2md1t00034bh3123nm4op', 'Padang Lawas', 'pdlws', '2026-04-18 22:55:34.140', '2026-04-18 22:55:34.140'),
('cmo4xrb9300183xmsdpu9k111', 'cmnx2md1t00034bh3123nm4op', 'Padang Lawas Utara', 'pdlwsut', '2026-04-18 22:55:52.503', '2026-04-18 22:55:52.503'),
('cmo4xrrdq00193xmsjuvc9wl1', 'cmnx2md1t00034bh3123nm4op', 'Pakpak Bharat', 'ppkbar', '2026-04-18 22:56:13.406', '2026-04-18 22:56:13.406'),
('cmo4xs542001a3xmsode705b4', 'cmnx2md1t00034bh3123nm4op', 'Samosir', 'smsr', '2026-04-18 22:56:31.202', '2026-04-18 22:56:31.202'),
('cmo4xsgnn001b3xmsw993l2sr', 'cmnx2md1t00034bh3123nm4op', 'Serdang Bedagai', 'srbdgi', '2026-04-18 22:56:46.163', '2026-04-18 22:56:46.163'),
('cmo4xsrst001c3xms5fozly5c', 'cmnx2md1t00034bh3123nm4op', 'Simalungun', 'smlgn', '2026-04-18 22:57:00.604', '2026-04-18 22:57:00.604'),
('cmo4xt7hh001d3xms0cq886bc', 'cmnx2md1t00034bh3123nm4op', 'Tapanuli Selatan', 'tapsel', '2026-04-18 22:57:20.933', '2026-04-18 22:57:20.933'),
('cmo4xtj6v001e3xmspq2404ei', 'cmnx2md1t00034bh3123nm4op', 'Tapanuli Tengah', 'tapteng', '2026-04-18 22:57:36.103', '2026-04-18 22:57:36.103'),
('cmo4xtylu001f3xmso78li0il', 'cmnx2md1t00034bh3123nm4op', 'Tapanuli Utara', 'taput', '2026-04-18 22:57:56.082', '2026-04-18 22:57:56.082'),
('cmo4xu845001g3xmsygunjfry', 'cmnx2md1t00034bh3123nm4op', 'Toba', 'tba', '2026-04-18 22:58:08.406', '2026-04-18 22:58:08.406'),
('cmo4xujqu001h3xms8jvkguo8', 'cmnx2md1t00034bh3123nm4op', 'Medan', 'mdn', '2026-04-18 22:58:23.478', '2026-04-18 22:58:23.478'),
('cmo4xut8k001i3xms2wxfkhw0', 'cmnx2md1t00034bh3123nm4op', 'Binjai', 'bji', '2026-04-18 22:58:35.781', '2026-04-18 22:58:35.781'),
('cmo4xv738001j3xms6f8qlcw8', 'cmnx2md1t00034bh3123nm4op', 'Gunungsitoli', 'gnsito', '2026-04-18 22:58:53.732', '2026-04-18 22:58:53.732'),
('cmo4xvkwg001k3xms1p4gu4ex', 'cmnx2md1t00034bh3123nm4op', 'Padang Sidempuan', 'pdsid', '2026-04-18 22:59:11.632', '2026-04-18 22:59:11.632'),
('cmo4xw6yc001l3xmsuhim91qg', 'cmnx2md1t00034bh3123nm4op', 'Pematangsiantar', 'ptgsian', '2026-04-18 22:59:40.212', '2026-04-18 22:59:40.212'),
('cmo4xwj8i001m3xmseb1mnkxw', 'cmnx2md1t00034bh3123nm4op', 'Sibolga', 'sbg', '2026-04-18 22:59:56.130', '2026-04-18 22:59:56.130'),
('cmo4xwucq001n3xms3tgr4kk3', 'cmnx2md1t00034bh3123nm4op', 'Tanjungbalai', 'tjbli', '2026-04-18 23:00:10.538', '2026-04-18 23:00:10.538'),
('cmo4xx6ex001o3xmsbtltc79q', 'cmnx2md1t00034bh3123nm4op', 'Tebing Tinggi', 'tbtgi', '2026-04-18 23:00:26.169', '2026-04-18 23:00:26.169'),
('cmo4xy1l4001p3xmsmer8n9v8', 'cmnx2mmb000044bh315ddjuge', 'Agam', 'agm', '2026-04-18 23:01:06.567', '2026-04-18 23:01:06.567'),
('cmo4xycku001q3xmsbgxj8ahg', 'cmnx2mmb000044bh315ddjuge', 'Dharmasraya', 'dha', '2026-04-18 23:01:20.814', '2026-04-18 23:01:20.814'),
('cmo4xyth2001r3xmswnfnn2by', 'cmnx2mmb000044bh315ddjuge', 'Kepulauan Mentawai', 'kpmtwi', '2026-04-18 23:01:42.710', '2026-04-18 23:01:42.710'),
('cmo4xzba7001s3xms1q8x78ve', 'cmnx2mmb000044bh315ddjuge', 'Lima Puluh Kota', 'lpkt', '2026-04-18 23:02:05.791', '2026-04-18 23:02:05.791'),
('cmo4xzokf001t3xms3b5xqyq2', 'cmnx2mmb000044bh315ddjuge', 'Padang Pariaman', 'pdpar', '2026-04-18 23:02:23.006', '2026-04-18 23:02:23.006'),
('cmo4xzw3c001u3xmsr1hh2l3a', 'cmnx2mmb000044bh315ddjuge', 'Pasaman', 'pas', '2026-04-18 23:02:32.760', '2026-04-18 23:02:32.760'),
('cmo4y08vg001v3xmsid0kn3er', 'cmnx2mmb000044bh315ddjuge', 'Pasaman Barat', 'pasbar', '2026-04-18 23:02:49.323', '2026-04-18 23:02:49.323'),
('cmo4y0kpe001w3xms2eo08fr6', 'cmnx2mmb000044bh315ddjuge', 'Pesisir Selatan', 'pssel', '2026-04-18 23:03:04.657', '2026-04-18 23:03:04.657'),
('cmo4y0xdu001x3xms0jl0qdld', 'cmnx2mmb000044bh315ddjuge', 'Sijunjung', 'sjjg', '2026-04-18 23:03:21.090', '2026-04-18 23:03:21.090'),
('cmo4y16xk001y3xmsi8bvveag', 'cmnx2mmb000044bh315ddjuge', 'Solok', 'sol', '2026-04-18 23:03:33.464', '2026-04-18 23:03:33.464'),
('cmo4y1feo001z3xmsq7mpfm6k', 'cmnx2mmb000044bh315ddjuge', 'Solok Selatan', 'solsel', '2026-04-18 23:03:44.448', '2026-04-18 23:03:44.448'),
('cmo4y1q4h00203xms4t7bgw9x', 'cmnx2mmb000044bh315ddjuge', 'Tanah Datar', 'tndtr', '2026-04-18 23:03:58.337', '2026-04-18 23:03:58.337'),
('cmo4y21og00213xmskj4lv6u6', 'cmnx2mmb000044bh315ddjuge', 'Bukittinggi', 'bktgi', '2026-04-18 23:04:13.312', '2026-04-18 23:04:13.312'),
('cmo4y2aoh00223xmsgcazyqf3', 'cmnx2mmb000044bh315ddjuge', 'Padang', 'pdg', '2026-04-18 23:04:24.977', '2026-04-18 23:04:24.977'),
('cmo4y2kf400233xms98hv452x', 'cmnx2mmb000044bh315ddjuge', 'Padang Panjang', 'pdpjg', '2026-04-18 23:04:37.600', '2026-04-18 23:04:37.600'),
('cmo4y304l00243xmstnq9u7cm', 'cmnx2mmb000044bh315ddjuge', 'Pariaman', 'par', '2026-04-18 23:04:57.956', '2026-04-18 23:04:57.956'),
('cmo4y3a3900253xmsdqj94bqg', 'cmnx2mmb000044bh315ddjuge', 'Payakumbuh', 'pykmbh', '2026-04-18 23:05:10.870', '2026-04-18 23:05:10.870'),
('cmo4y3li800263xmssroqiytb', 'cmnx2mmb000044bh315ddjuge', 'Sawahlunto', 'swhlnto', '2026-04-18 23:05:25.664', '2026-04-18 23:05:25.664'),
('cmo4y3y3s00273xmsqzx43yjd', 'cmnx2mmb000044bh315ddjuge', 'Solok Kota', 'solk', '2026-04-18 23:05:41.992', '2026-04-18 23:05:41.992'),
('cmo4y4wyj00283xmskw1dku1e', 'cmnx2odol00084bh3qqyxs53e', 'Palembang', 'pal', '2026-04-18 23:06:27.163', '2026-04-18 23:06:27.163'),
('cmo4y58oe00293xmsr1j9lsli', 'cmnx2odol00084bh3qqyxs53e', 'Lubuklinggau', 'lbling', '2026-04-18 23:06:42.349', '2026-04-18 23:06:42.349'),
('cmo4y5m8x002a3xms6jj3i1p7', 'cmnx2odol00084bh3qqyxs53e', 'Prabumulih', 'pbmul', '2026-04-18 23:06:59.937', '2026-04-18 23:06:59.937'),
('cmo4y5w38002b3xmsyfj04p3l', 'cmnx2odol00084bh3qqyxs53e', 'Pagaralam', 'pgralm', '2026-04-18 23:07:12.692', '2026-04-18 23:07:12.692'),
('cmo4y6e3a002c3xms5nr5pduh', 'cmnx2odol00084bh3qqyxs53e', 'Ogan Komering Ulu', 'oku', '2026-04-18 23:07:36.022', '2026-04-18 23:07:36.022'),
('cmo4y6wu8002d3xmsmfujw6ho', 'cmnx2odol00084bh3qqyxs53e', 'Ogan Komering Ulu Timur', 'okutim', '2026-04-18 23:08:00.320', '2026-04-18 23:08:00.320'),
('cmo4y787m002e3xmsgy63sep0', 'cmnx2odol00084bh3qqyxs53e', 'Ogan Komering Ulu Selatan', 'okusel', '2026-04-18 23:08:15.058', '2026-04-18 23:08:15.058'),
('cmo4y7kv7002f3xmsa6tu5so9', 'cmnx2odol00084bh3qqyxs53e', 'Ogan Komering Ilir', 'oki', '2026-04-18 23:08:31.459', '2026-04-18 23:08:31.459'),
('cmo4y7v0u002g3xms8mssk5s7', 'cmnx2odol00084bh3qqyxs53e', 'Muara Enim', 'mrenm', '2026-04-18 23:08:44.622', '2026-04-18 23:08:44.622'),
('cmo4y828g002h3xmsj6it53wl', 'cmnx2odol00084bh3qqyxs53e', 'Lahat', 'lht', '2026-04-18 23:08:53.968', '2026-04-18 23:08:53.968'),
('cmo4y8aso002i3xmspy8xih4j', 'cmnx2odol00084bh3qqyxs53e', 'Musi Rawas', 'msrws', '2026-04-18 23:09:05.064', '2026-04-18 23:09:05.064'),
('cmo4y8kuh002j3xmsfd03fapk', 'cmnx2odol00084bh3qqyxs53e', 'Musi Banyuasin', 'msbanyu', '2026-04-18 23:09:18.089', '2026-04-18 23:09:18.089'),
('cmo4y8u3h002k3xmsoloxau8u', 'cmnx2odol00084bh3qqyxs53e', 'Banyuasin', 'bnyasn', '2026-04-18 23:09:30.078', '2026-04-18 23:09:30.078'),
('cmo4y9i19002l3xmsqqcgtpfm', 'cmnx2odol00084bh3qqyxs53e', 'Musi Rawas Utara', 'musatara', '2026-04-18 23:10:01.101', '2026-04-18 23:10:01.101'),
('cmo4ya32r002m3xms4ep8rztg', 'cmnx2odol00084bh3qqyxs53e', 'Penukal Abab Lematang Ilir', 'pali', '2026-04-18 23:10:28.370', '2026-04-18 23:10:28.370'),
('cmo4yag2y002n3xmsrpjmc834', 'cmnx2odol00084bh3qqyxs53e', 'Empat Lawang', 'eplwg', '2026-04-18 23:10:45.226', '2026-04-18 23:10:45.226'),
('cmo4yawur002o3xms6e3sdi8k', 'cmnx2odol00084bh3qqyxs53e', 'Ogan Ilir', 'ognilr', '2026-04-18 23:11:06.962', '2026-04-18 23:11:06.962'),
('cmo4ycuss002p3xms9gtk92a7', 'cmo4xel9f000c3xmscyiun255', 'Manado', 'mdo', '2026-04-18 23:12:37.612', '2026-04-18 23:12:41.878'),
('cmo4ydb1m002q3xmsysm47uvt', 'cmo4xel9f000c3xmscyiun255', 'Bitung', 'bit', '2026-04-18 23:12:58.666', '2026-04-18 23:12:58.666');
INSERT INTO `city` (`id`, `idProvince`, `title`, `kode`, `createdAt`, `updatedAt`) VALUES
('cmo4yfaz0002r3xmsmjlz09wx', 'cmo4xel9f000c3xmscyiun255', 'Tomohon', 'tmhn', '2026-04-18 23:14:31.883', '2026-04-18 23:14:31.883'),
('cmo4yfocn002s3xmsoa7xlamk', 'cmo4xel9f000c3xmscyiun255', 'Kotamobagu', 'ktmoga', '2026-04-18 23:14:49.222', '2026-04-18 23:14:49.222'),
('cmo4yg2wm002t3xmst13hazt3', 'cmo4xel9f000c3xmscyiun255', 'Minahasa', 'mnhs', '2026-04-18 23:15:08.086', '2026-04-18 23:15:08.086'),
('cmo4ygcow002u3xmst4on6mtu', 'cmo4xel9f000c3xmscyiun255', 'Minahasa Utara', 'minaut', '2026-04-18 23:15:20.768', '2026-04-18 23:15:20.768'),
('cmo4ygpzc002v3xmsgzx3iitt', 'cmo4xel9f000c3xmscyiun255', 'Minahasa Selatan', 'minasel', '2026-04-18 23:15:37.991', '2026-04-18 23:15:37.991'),
('cmo4yh18c002w3xmsfivd0fvd', 'cmo4xel9f000c3xmscyiun255', 'Minahasa Tenggara', 'minatara', '2026-04-18 23:15:52.572', '2026-04-18 23:15:52.572'),
('cmo4yhi1m002x3xmsd17rloce', 'cmo4xel9f000c3xmscyiun255', 'Bolaang Mongondow', 'bolmdw', '2026-04-18 23:16:14.362', '2026-04-18 23:16:14.362'),
('cmo4yhyqq002y3xmsli7d6hum', 'cmo4xel9f000c3xmscyiun255', 'Bolaang Mongondow Utara', 'bolmut', '2026-04-18 23:16:36.001', '2026-04-18 23:16:36.001'),
('cmo4yik8m002z3xmsu31gx1om', 'cmo4xel9f000c3xmscyiun255', 'Bolaang Mongondow Selatan', 'bolmsel', '2026-04-18 23:17:03.862', '2026-04-18 23:17:03.862'),
('cmo4yiz1y00303xms3n3qapn2', 'cmo4xel9f000c3xmscyiun255', 'Bolaang Mongondow Timur', 'bolmtim', '2026-04-18 23:17:23.062', '2026-04-18 23:17:23.062'),
('cmo4yjewj00313xmsdbvp4kw3', 'cmo4xel9f000c3xmscyiun255', 'Kepulauan Sangihe', 'kpsang', '2026-04-18 23:17:43.602', '2026-04-18 23:17:43.602'),
('cmo4yjrs000323xmsb4kuvqz7', 'cmo4xel9f000c3xmscyiun255', 'Kepulauan Talaud', 'kptal', '2026-04-18 23:18:00.288', '2026-04-18 23:18:00.288'),
('cmo4yk3mn00333xmsnfbzru8b', 'cmo4xel9f000c3xmscyiun255', 'Kepulauan Sitaro', 'kpsito', '2026-04-18 23:18:15.647', '2026-04-18 23:18:15.647'),
('cmo4ykusx00343xms3h4bl2pt', 'cmo4xf5g3000d3xmsp4el96b9', 'Gorontalo', 'grtl', '2026-04-18 23:18:50.865', '2026-04-18 23:18:50.865'),
('cmo4yl7ny00353xms7utmdlak', 'cmo4xf5g3000d3xmsp4el96b9', 'Boalemo', 'boal', '2026-04-18 23:19:07.534', '2026-04-18 23:19:07.534'),
('cmo4yljbm00363xms1mmrf7hj', 'cmo4xf5g3000d3xmsp4el96b9', 'Bone Bolango', 'bnbol', '2026-04-18 23:19:22.642', '2026-04-18 23:19:22.642'),
('cmo4yluw800373xms5bt8w7d9', 'cmo4xf5g3000d3xmsp4el96b9', 'Gorontalo Kota', 'grtlk', '2026-04-18 23:19:37.641', '2026-04-18 23:19:37.641'),
('cmo4ym8nv00383xmspho6e741', 'cmo4xf5g3000d3xmsp4el96b9', 'Gorontalo Utara', 'gorut', '2026-04-18 23:19:55.483', '2026-04-18 23:19:55.483'),
('cmo4ymln900393xmscfpkuf2n', 'cmo4xf5g3000d3xmsp4el96b9', 'Pohuwato', 'phwt', '2026-04-18 23:20:12.309', '2026-04-18 23:20:12.309'),
('cmo4ynfta003a3xms1k7fgh0o', 'cmo4xflwc000e3xmsbc98gps2', 'Majene', 'maje', '2026-04-18 23:20:51.406', '2026-04-18 23:20:51.406'),
('cmo4ynqn1003b3xmsvzyyvnts', 'cmo4xflwc000e3xmsbc98gps2', 'Polewali Mandar', 'polman', '2026-04-18 23:21:05.437', '2026-04-18 23:21:05.437'),
('cmo4ynxrp003c3xms3wir8sh1', 'cmo4xflwc000e3xmsbc98gps2', 'Mamasa', 'mmsa', '2026-04-18 23:21:14.677', '2026-04-18 23:21:14.677'),
('cmo4yo4e2003d3xmszntoiywy', 'cmo4xflwc000e3xmsbc98gps2', 'Mamuju', 'mmj', '2026-04-18 23:21:23.258', '2026-04-18 23:21:23.258'),
('cmo4yodu1003e3xms1xr0aagl', 'cmo4xflwc000e3xmsbc98gps2', 'Mamuju Tengah', 'mmjteng', '2026-04-18 23:21:35.497', '2026-04-18 23:21:35.497'),
('cmo4yoo7x003f3xmsolg8oa6g', 'cmo4xflwc000e3xmsbc98gps2', 'Pasangkayu', 'pskay', '2026-04-18 23:21:48.957', '2026-04-18 23:21:48.957'),
('cmo4z4fdt003g3xmsw2yqkxji', 'cmo4xfyp8000f3xmsyov0ej4w', 'Palu', 'plu', '2026-04-18 23:34:03.997', '2026-04-18 23:34:03.997'),
('cmo4z4ydf003h3xmsrw492m3d', 'cmo4xfyp8000f3xmsyov0ej4w', 'Banggai', 'bgi', '2026-04-18 23:34:28.611', '2026-04-18 23:34:28.611'),
('cmo4z5cj2003i3xmsedx6djkt', 'cmo4xfyp8000f3xmsyov0ej4w', 'Banggai Kepulauan', 'bgkep', '2026-04-18 23:34:46.958', '2026-04-18 23:34:46.958'),
('cmo4z5q78003j3xmsil3s0bmb', 'cmo4xfyp8000f3xmsyov0ej4w', 'Banggai Laut', 'bgla', '2026-04-18 23:35:04.676', '2026-04-18 23:35:04.676'),
('cmo4z613u003k3xmsh2rzzpwl', 'cmo4xfyp8000f3xmsyov0ej4w', 'Buol', 'bul', '2026-04-18 23:35:18.810', '2026-04-18 23:35:18.810'),
('cmo4z69w4003l3xms39h4174h', 'cmo4xfyp8000f3xmsyov0ej4w', 'Donggala', 'dgl', '2026-04-18 23:35:30.196', '2026-04-18 23:35:30.196'),
('cmo4z6pfm003m3xmsxh4m7xqb', 'cmo4xfyp8000f3xmsyov0ej4w', 'Morowali', 'moro', '2026-04-18 23:35:50.337', '2026-04-18 23:35:50.337'),
('cmo4z7009003n3xms7ld7om1x', 'cmo4xfyp8000f3xmsyov0ej4w', 'Morowali Utara', 'morut', '2026-04-18 23:36:04.041', '2026-04-18 23:36:04.041'),
('cmo4z7cn5003o3xmsdxujiah8', 'cmo4xfyp8000f3xmsyov0ej4w', 'Parigi Moutong', 'parmo', '2026-04-18 23:36:20.417', '2026-04-18 23:36:20.417'),
('cmo4z7ly8003p3xms6q4igc18', 'cmo4xfyp8000f3xmsyov0ej4w', 'Poso', 'pso', '2026-04-18 23:36:32.480', '2026-04-18 23:36:32.480'),
('cmo4z7tfj003q3xmsi011xjyn', 'cmo4xfyp8000f3xmsyov0ej4w', 'Sigi', 'sgi', '2026-04-18 23:36:42.174', '2026-04-18 23:36:42.174'),
('cmo4z85xd003r3xmsd1tw1opn', 'cmo4xfyp8000f3xmsyov0ej4w', 'Tojo Una-una', 'tjuna', '2026-04-18 23:36:58.369', '2026-04-18 23:36:58.369'),
('cmo4z8fc3003s3xmsagjsu4j9', 'cmo4xfyp8000f3xmsyov0ej4w', 'Tolitoli', 'toltol', '2026-04-18 23:37:10.564', '2026-04-18 23:37:10.564'),
('cmo4z9k6q003t3xmssa3mgtgo', 'cmo4xg745000g3xmsp5ji1vee', 'Bantaeng', 'btae', '2026-04-18 23:38:03.506', '2026-04-18 23:38:03.506'),
('cmo4z9se7003u3xmsf70s7k5t', 'cmo4xg745000g3xmsp5ji1vee', 'Barru', 'brru', '2026-04-18 23:38:14.144', '2026-04-18 23:38:14.144'),
('cmo4za1gh003v3xmsuk92tk1q', 'cmo4xg745000g3xmsp5ji1vee', 'Bone', 'bne', '2026-04-18 23:38:25.888', '2026-04-18 23:38:25.888'),
('cmo4zab62003w3xms9fbcfc6t', 'cmo4xg745000g3xmsp5ji1vee', 'Bulukumba', 'blkba', '2026-04-18 23:38:38.475', '2026-04-18 23:38:38.475'),
('cmo4zakvq003x3xmsp3t1o9e6', 'cmo4xg745000g3xmsp5ji1vee', 'Enrekang', 'erkg', '2026-04-18 23:38:51.062', '2026-04-18 23:38:51.062'),
('cmo4zars6003y3xms23odl2wg', 'cmo4xg745000g3xmsp5ji1vee', 'Gowa', 'gow', '2026-04-18 23:39:00.006', '2026-04-18 23:39:00.006'),
('cmo4zazs9003z3xmspwge7un1', 'cmo4xg745000g3xmsp5ji1vee', 'Jeneponto', 'jene', '2026-04-18 23:39:10.376', '2026-04-18 23:39:10.376'),
('cmo4zbcbe00403xmsvwizh4hz', 'cmo4xg745000g3xmsp5ji1vee', 'Kepulauan Selayar', 'kpsel', '2026-04-18 23:39:26.617', '2026-04-18 23:39:26.617'),
('cmo4zbl1b00413xmsxu0j5mcr', 'cmo4xg745000g3xmsp5ji1vee', 'Luwu', 'lwu', '2026-04-18 23:39:37.919', '2026-04-18 23:39:37.919'),
('cmo4zbxco00423xmsgm0sl9kp', 'cmo4xg745000g3xmsp5ji1vee', 'Luwu Timur', 'lwtim', '2026-04-18 23:39:53.879', '2026-04-18 23:39:53.879'),
('cmo4zc57r00433xmsgbqnp6ec', 'cmo4xg745000g3xmsp5ji1vee', 'Luwu Utara', 'lwut', '2026-04-18 23:40:04.071', '2026-04-18 23:40:04.071'),
('cmo4zcfev00443xms3rcdpv9y', 'cmo4xg745000g3xmsp5ji1vee', 'Maros', 'mar', '2026-04-18 23:40:17.286', '2026-04-18 23:40:17.286'),
('cmo4zczy300453xmsimpvwip4', 'cmo4xg745000g3xmsp5ji1vee', 'Pangkajene dan Kepulauan', 'pangkapel', '2026-04-18 23:40:43.899', '2026-04-18 23:40:43.899'),
('cmo4zda0h00463xmszf3vkw2o', 'cmo4xg745000g3xmsp5ji1vee', 'Pinrang', 'pnrg', '2026-04-18 23:40:56.945', '2026-04-18 23:40:56.945'),
('cmo4zdtwg00473xmsffsvh668', 'cmo4xg745000g3xmsp5ji1vee', 'Sidenreng Rappang', 'sdrap', '2026-04-18 23:41:22.720', '2026-04-18 23:41:22.720'),
('cmo4ze3fw00483xms10o9nfga', 'cmo4xg745000g3xmsp5ji1vee', 'Sinjai', 'sin', '2026-04-18 23:41:35.084', '2026-04-18 23:41:35.084'),
('cmo4zeei600493xmsk4hlwg4i', 'cmo4xg745000g3xmsp5ji1vee', 'Soppeng', 'sop', '2026-04-18 23:41:49.422', '2026-04-18 23:41:49.422'),
('cmo4zem32004a3xmsczujhibw', 'cmo4xg745000g3xmsp5ji1vee', 'Takalar', 'tklr', '2026-04-18 23:41:59.246', '2026-04-18 23:41:59.246'),
('cmo4zf2i8004b3xmsey1hydma', 'cmo4xg745000g3xmsp5ji1vee', 'Tana Toraja', 'tntor', '2026-04-18 23:42:20.528', '2026-04-18 23:42:20.528'),
('cmo4zfinz004c3xmsjh8szygx', 'cmo4xg745000g3xmsp5ji1vee', 'Tana Toraja Utara', 'tntorut', '2026-04-18 23:42:41.471', '2026-04-18 23:42:41.471'),
('cmo4zfqlx004d3xmsrd0alkq7', 'cmo4xg745000g3xmsp5ji1vee', 'Wajo', 'waj', '2026-04-18 23:42:51.766', '2026-04-18 23:42:51.766'),
('cmo4zfyle004e3xms647l9jyg', 'cmo4xg745000g3xmsp5ji1vee', 'Makassar', 'mks', '2026-04-18 23:43:02.113', '2026-04-18 23:43:02.113'),
('cmo4zg6na004f3xmsdzqvby1m', 'cmo4xg745000g3xmsp5ji1vee', 'Palopo', 'plpo', '2026-04-18 23:43:12.550', '2026-04-18 23:43:12.550'),
('cmo4zgd84004g3xms1atv1wtm', 'cmo4xg745000g3xmsp5ji1vee', 'Parepare', 'pare', '2026-04-18 23:43:21.076', '2026-04-18 23:43:21.076'),
('cmo4zhnt4004h3xms029lb8xo', 'cmo4xgvpn000h3xmsjdcukemt', 'Bombana', 'bom', '2026-04-18 23:44:21.448', '2026-04-18 23:44:21.448'),
('cmo4zhuvo004i3xms1uljlw71', 'cmo4xgvpn000h3xmsjdcukemt', 'Buton', 'but', '2026-04-18 23:44:30.612', '2026-04-18 23:44:30.612'),
('cmo4zi7q4004j3xmsev94lnvb', 'cmo4xgvpn000h3xmsjdcukemt', 'Buton Selatan', 'butsel', '2026-04-18 23:44:47.259', '2026-04-18 23:44:47.259'),
('cmo4zihpi004k3xmsjnnhpwlx', 'cmo4xgvpn000h3xmsjdcukemt', 'Buton Tengah', 'buteng', '2026-04-18 23:45:00.198', '2026-04-18 23:45:00.198'),
('cmo4ziueh004l3xmsyapfkv90', 'cmo4xgvpn000h3xmsjdcukemt', 'Buton Utara', 'butut', '2026-04-18 23:45:16.649', '2026-04-18 23:45:16.649'),
('cmo4zj6jw004m3xmsvmz7clgk', 'cmo4xgvpn000h3xmsjdcukemt', 'Kolaka', 'kol', '2026-04-18 23:45:32.395', '2026-04-18 23:45:32.395'),
('cmo4zjgqc004n3xmslau1tyua', 'cmo4xgvpn000h3xmsjdcukemt', 'Kolaka Timur', 'koltim', '2026-04-18 23:45:45.589', '2026-04-18 23:45:45.589'),
('cmo4zjqwx004o3xmsg6nn6die', 'cmo4xgvpn000h3xmsjdcukemt', 'Kolaka Utara', 'kolut', '2026-04-18 23:45:58.785', '2026-04-18 23:45:58.785'),
('cmo4zjyqe004p3xms6dl1ukhk', 'cmo4xgvpn000h3xmsjdcukemt', 'Konawe', 'kona', '2026-04-18 23:46:08.918', '2026-04-18 23:46:08.918'),
('cmo4zkayq004q3xmsyykg4fb2', 'cmo4xgvpn000h3xmsjdcukemt', 'Konawe Kepulauan', 'konkep', '2026-04-18 23:46:24.769', '2026-04-18 23:46:24.769'),
('cmo4zkoh4004r3xmsgghlp6zq', 'cmo4xgvpn000h3xmsjdcukemt', 'Konawe Selatan', 'knsel', '2026-04-18 23:46:42.279', '2026-04-18 23:46:42.279'),
('cmo4zl3bz004s3xmsnittr3r3', 'cmo4xgvpn000h3xmsjdcukemt', 'Konawe Utara', 'konut', '2026-04-18 23:47:01.535', '2026-04-18 23:47:01.535'),
('cmo4zlb5x004t3xms97z636h3', 'cmo4xgvpn000h3xmsjdcukemt', 'Muna', 'mun', '2026-04-18 23:47:11.686', '2026-04-18 23:47:11.686'),
('cmo4zlkt8004u3xmsjmbejqgn', 'cmo4xgvpn000h3xmsjdcukemt', 'Muna Barat', 'munbar', '2026-04-18 23:47:24.188', '2026-04-18 23:47:24.188'),
('cmo4zlt8v004v3xmsh6bdlte0', 'cmo4xgvpn000h3xmsjdcukemt', 'Wakatobi', 'wktb', '2026-04-18 23:47:35.120', '2026-04-18 23:47:35.120'),
('cmo4zm43f004w3xmsdf9nzfme', 'cmo4xgvpn000h3xmsjdcukemt', 'Kendari', 'kdri', '2026-04-18 23:47:49.179', '2026-04-18 23:47:49.179'),
('cmo4zm8ql004x3xms6zcq75i4', 'cmo4xgvpn000h3xmsjdcukemt', 'Baubau', 'bau', '2026-04-18 23:47:55.197', '2026-04-18 23:47:55.197'),
('cmo4zoa9k004y3xmsjhgiew56', 'cmo4xh6ec000i3xmsocgor7cc', 'Buru', 'bur', '2026-04-18 23:49:30.487', '2026-04-18 23:49:30.487'),
('cmo4zoham004z3xmsanijvqax', 'cmo4xh6ec000i3xmsocgor7cc', 'Buru Selatan', 'bursel', '2026-04-18 23:49:39.599', '2026-04-18 23:49:39.599'),
('cmo4zorin00503xmsndvxrtea', 'cmo4xh6ec000i3xmsocgor7cc', 'Kepulauan Aru', 'kparu', '2026-04-18 23:49:52.846', '2026-04-18 23:49:52.846'),
('cmo4zp2ki00513xmsjurixx2u', 'cmo4xh6ec000i3xmsocgor7cc', 'Kepulauan Tanimbar', 'kptabr', '2026-04-18 23:50:07.171', '2026-04-18 23:50:07.171'),
('cmo4zpfu000523xms3f4o9vpu', 'cmo4xh6ec000i3xmsocgor7cc', 'Maluku Barat Daya', 'malbd', '2026-04-18 23:50:24.359', '2026-04-18 23:50:24.359'),
('cmo4zpnww00533xmsomv83mmd', 'cmo4xh6ec000i3xmsocgor7cc', 'Maluku Tengah', 'malteng', '2026-04-18 23:50:34.832', '2026-04-18 23:50:34.832'),
('cmo4zpwic00543xmse2sxtf27', 'cmo4xh6ec000i3xmsocgor7cc', 'Maluku Tenggara', 'maltara', '2026-04-18 23:50:45.972', '2026-04-18 23:50:45.972'),
('cmo4zqavm00553xmsxg59hqkm', 'cmo4xh6ec000i3xmsocgor7cc', 'Seram Bagian Barat', 'serbar', '2026-04-18 23:51:04.593', '2026-04-18 23:51:04.593'),
('cmo4zqn4i00563xmstty51eug', 'cmo4xh6ec000i3xmsocgor7cc', 'Seram Bagian Timur', 'sertim', '2026-04-18 23:51:20.465', '2026-04-18 23:51:20.465'),
('cmo4zqw2b00573xmsdnl8dqtg', 'cmo4xh6ec000i3xmsocgor7cc', 'Ambon', 'abn', '2026-04-18 23:51:32.052', '2026-04-18 23:51:32.052'),
('cmo4zr2y500583xms36vswxjn', 'cmo4xh6ec000i3xmsocgor7cc', 'Tual', 'tul', '2026-04-18 23:51:40.972', '2026-04-18 23:51:40.972'),
('cmo4zs1od00593xmstntderct', 'cmo4xhd30000j3xms1ump4a1l', 'Halmahera Barat', 'hlbar', '2026-04-18 23:52:25.980', '2026-04-18 23:52:25.980'),
('cmo4zsb3r005a3xms2d1o6vor', 'cmo4xhd30000j3xms1ump4a1l', 'Halmahera Tengah', 'halteng', '2026-04-18 23:52:38.200', '2026-04-18 23:52:38.200'),
('cmo4zsmiw005b3xmsezwbr3ze', 'cmo4xhd30000j3xms1ump4a1l', 'Halmahera Utara', 'halut', '2026-04-18 23:52:53.000', '2026-04-18 23:52:53.000'),
('cmo4zsxx8005c3xmsgxlypwq6', 'cmo4xhd30000j3xms1ump4a1l', 'Halmahera Selatan', 'halsel', '2026-04-18 23:53:07.773', '2026-04-18 23:53:07.773'),
('cmo4ztaxh005d3xmsb6skfblw', 'cmo4xhd30000j3xms1ump4a1l', 'Halmahera Timur', 'haltim', '2026-04-18 23:53:24.629', '2026-04-18 23:53:24.629'),
('cmo4ztmh4005e3xmsadtza4i1', 'cmo4xhd30000j3xms1ump4a1l', 'Kepulauan Sula', 'kepsul', '2026-04-18 23:53:39.593', '2026-04-18 23:53:39.593'),
('cmo4zu8sv005f3xmso1o337p6', 'cmo4xhd30000j3xms1ump4a1l', 'Pulau Taliabu', 'pltal', '2026-04-18 23:54:08.527', '2026-04-18 23:54:08.527'),
('cmo4zuiiz005g3xms7va6gowb', 'cmo4xhd30000j3xms1ump4a1l', 'Pulau Morotai', 'plmor', '2026-04-18 23:54:21.131', '2026-04-18 23:54:21.131'),
('cmo4zv48n005h3xms74xm2fxa', 'cmo4xhd30000j3xms1ump4a1l', 'Ternate', 'trnte', '2026-04-18 23:54:49.271', '2026-04-18 23:54:49.271'),
('cmo4zvewk005i3xms7vcqs72j', 'cmo4xhd30000j3xms1ump4a1l', 'Tidore Kepulauan', 'tdr', '2026-04-18 23:55:03.092', '2026-04-18 23:55:03.092'),
('cmo4zyfuk005o3xmsre4xex4v', 'cmo4zw7yv005j3xms0ywjqrt1', 'Jayapura', 'jyp', '2026-04-18 23:57:24.284', '2026-04-18 23:57:24.284'),
('cmo4zyofy005p3xms82pcgham', 'cmo4zw7yv005j3xms0ywjqrt1', 'Jayapura Kota', 'jypk', '2026-04-18 23:57:35.423', '2026-04-18 23:57:35.423'),
('cmo4zyyl4005q3xms8rtzkdzg', 'cmo4zw7yv005j3xms0ywjqrt1', 'Keerom', 'ker', '2026-04-18 23:57:48.567', '2026-04-18 23:57:48.567'),
('cmo4zz9oe005r3xms3u3oa4o8', 'cmo4zw7yv005j3xms0ywjqrt1', 'Sarmi', 'srm', '2026-04-18 23:58:02.942', '2026-04-18 23:58:02.942'),
('cmo4zzm04005s3xmsfxmb7e3q', 'cmo4zw7yv005j3xms0ywjqrt1', 'Mamberamo Raya', 'mamra', '2026-04-18 23:58:18.916', '2026-04-18 23:58:18.916'),
('cmo4zzxh8005t3xms2i9bb8f3', 'cmo4zw7yv005j3xms0ywjqrt1', 'Supiori', 'supr', '2026-04-18 23:58:33.788', '2026-04-18 23:58:33.788'),
('cmo5007om005u3xms75eguzm0', 'cmo4zw7yv005j3xms0ywjqrt1', 'Biak Numfor', 'bknum', '2026-04-18 23:58:47.014', '2026-04-18 23:58:47.014'),
('cmo500k5g005v3xmsx5rno6xp', 'cmo4zw7yv005j3xms0ywjqrt1', 'Kepulauan Yapen', 'kpyap', '2026-04-18 23:59:03.172', '2026-04-18 23:59:03.172'),
('cmo500t4p005w3xmsjptvwuyj', 'cmo4zw7yv005j3xms0ywjqrt1', 'Waropen', 'wrpn', '2026-04-18 23:59:14.810', '2026-04-18 23:59:14.810'),
('cmo501fnh005x3xmssofms91t', 'cmo4zwgsz005k3xmsjjyg9bd0', 'Nabire', 'nab', '2026-04-18 23:59:43.997', '2026-04-18 23:59:43.997'),
('cmo501nv9005y3xms2asvv6gl', 'cmo4zwgsz005k3xmsjjyg9bd0', 'Mimika', 'mmk', '2026-04-18 23:59:54.646', '2026-04-18 23:59:54.646'),
('cmo501xd9005z3xmsqkqxpc2h', 'cmo4zwgsz005k3xmsjjyg9bd0', 'Paniai', 'pani', '2026-04-19 00:00:06.956', '2026-04-19 00:00:06.956'),
('cmo50290f00603xmsk3oc55p8', 'cmo4zwgsz005k3xmsjjyg9bd0', 'Dogiyai', 'dog', '2026-04-19 00:00:22.047', '2026-04-19 00:00:32.471'),
('cmo502q7w00613xmsjcy2a95n', 'cmo4zwgsz005k3xmsjjyg9bd0', 'Deiyai', 'dei', '2026-04-19 00:00:44.347', '2026-04-19 00:00:44.347'),
('cmo502zlt00623xmsza1mpuec', 'cmo4zwgsz005k3xmsjjyg9bd0', 'Intan Jaya', 'itnjy', '2026-04-19 00:00:56.513', '2026-04-19 00:00:56.513'),
('cmo50377b00633xmsn2bxgjl0', 'cmo4zwgsz005k3xmsjjyg9bd0', 'Puncak', 'pck', '2026-04-19 00:01:06.358', '2026-04-19 00:01:06.358'),
('cmo5051qp00643xmsqi8w7o75', 'cmo4zwqcf005l3xmswh14g6t0', 'Jayawijaya', 'jywj', '2026-04-19 00:02:32.593', '2026-04-19 00:02:32.593'),
('cmo505jtm00653xmsrcqw2666', 'cmo4zwqcf005l3xmswh14g6t0', 'Pegunungan Bintang', 'pgbin', '2026-04-19 00:02:56.026', '2026-04-19 00:02:56.026'),
('cmo506u7g00663xmsi0diaw1w', 'cmo4zwqcf005l3xmswh14g6t0', 'Yahukimo', 'yahu', '2026-04-19 00:03:56.140', '2026-04-19 00:03:56.140'),
('cmo5073a500673xmsl0afjlr2', 'cmo4zwqcf005l3xmswh14g6t0', 'Tolikara', 'tolkar', '2026-04-19 00:04:07.901', '2026-04-19 00:04:07.901'),
('cmo507hv600683xms1tkel6il', 'cmo4zwqcf005l3xmswh14g6t0', 'Mamberamo Tengah', 'mamteng', '2026-04-19 00:04:26.802', '2026-04-19 00:04:26.802'),
('cmo507r7700693xms1bmqpaht', 'cmo4zwqcf005l3xmswh14g6t0', 'Yalimo', 'ylmo', '2026-04-19 00:04:38.899', '2026-04-19 00:04:38.899'),
('cmo508164006a3xmsad7c4gu1', 'cmo4zwqcf005l3xmswh14g6t0', 'Lanny Jaya', 'lanjay', '2026-04-19 00:04:51.819', '2026-04-19 00:04:51.819'),
('cmo508902006b3xmsqbhe87sv', 'cmo4zwqcf005l3xmswh14g6t0', 'Nduga', 'ndu', '2026-04-19 00:05:01.970', '2026-04-19 00:05:01.970'),
('cmo508ure006c3xmsasupzwvq', 'cmo4zwy64005m3xmsyv1mswns', 'Merauke', 'mer', '2026-04-19 00:05:30.169', '2026-04-19 00:05:30.169'),
('cmo5095cx006d3xmsjb6v2qni', 'cmo4zwy64005m3xmsyv1mswns', 'Boven Digoel', 'bov', '2026-04-19 00:05:43.905', '2026-04-19 00:05:43.905'),
('cmo509da2006e3xmso1t1stcw', 'cmo4zwy64005m3xmsyv1mswns', 'Mappi', 'map', '2026-04-19 00:05:54.169', '2026-04-19 00:05:54.169'),
('cmo509n38006f3xmshumq1ggf', 'cmo4zwy64005m3xmsyv1mswns', 'Asmat', 'amt', '2026-04-19 00:06:06.884', '2026-04-19 00:06:06.884'),
('cmo50a938006g3xmsrhzxw1f8', 'cmo4xhpp4000k3xmsvkho3bic', 'Manokwari', 'mnok', '2026-04-19 00:06:35.395', '2026-04-19 00:06:35.395'),
('cmo50aidv006h3xmsdlpn7zls', 'cmo4xhpp4000k3xmsvkho3bic', 'Manokwari Selatan', 'mansel', '2026-04-19 00:06:47.444', '2026-04-19 00:06:47.444'),
('cmo50auyz006i3xmsw20ekyfe', 'cmo4xhpp4000k3xmsvkho3bic', 'Pegunungan Arfak', 'pgarf', '2026-04-19 00:07:03.755', '2026-04-19 00:07:03.755'),
('cmo50b96v006j3xmsjxuifwam', 'cmo4xhpp4000k3xmsvkho3bic', 'Teluk Bintuni', 'tlbin', '2026-04-19 00:07:22.171', '2026-04-19 00:07:22.171'),
('cmo50brlu006k3xms09z871bk', 'cmo4xhpp4000k3xmsvkho3bic', 'Teluk Wondama', 'tlwon', '2026-04-19 00:07:46.050', '2026-04-19 00:07:46.050'),
('cmo50bymi006l3xmsuxi4ed7v', 'cmo4xhpp4000k3xmsvkho3bic', 'Kaimana', 'kai', '2026-04-19 00:07:55.147', '2026-04-19 00:07:55.147'),
('cmo50c5ti006m3xms4j5cpwif', 'cmo4xhpp4000k3xmsvkho3bic', 'Fakfak', 'fak', '2026-04-19 00:08:04.469', '2026-04-19 00:08:04.469'),
('cmo50crgq006n3xms2q0ftkxo', 'cmo4zx9sx005n3xms0bza3kuh', 'Sorong', 'sor', '2026-04-19 00:08:32.521', '2026-04-19 00:08:32.521'),
('cmo50czum006o3xmsoaqyapuj', 'cmo4zx9sx005n3xms0bza3kuh', 'Sorong Kota', 'sork', '2026-04-19 00:08:43.391', '2026-04-19 00:08:43.391'),
('cmo50dbdt006p3xms70vif25t', 'cmo4zx9sx005n3xms0bza3kuh', 'Sorong Selatan', 'sorsel', '2026-04-19 00:08:58.337', '2026-04-19 00:08:58.337'),
('cmo50dkti006q3xmsxcxpxh6w', 'cmo4zx9sx005n3xms0bza3kuh', 'Raja Ampat', 'rjapt', '2026-04-19 00:09:10.567', '2026-04-19 00:09:10.567'),
('cmo50duo4006r3xmsuruv495a', 'cmo4zx9sx005n3xms0bza3kuh', 'Tambrau', 'tamb', '2026-04-19 00:09:23.331', '2026-04-19 00:09:23.331'),
('cmo50e2o3006s3xmspdoqemjv', 'cmo4zx9sx005n3xms0bza3kuh', 'Maybrat', 'may', '2026-04-19 00:09:33.699', '2026-04-19 00:09:33.699');

-- --------------------------------------------------------

--
-- Table structure for table `classcus`
--

CREATE TABLE `classcus` (
  `id` varchar(191) NOT NULL,
  `idCategoryCus` varchar(191) NOT NULL,
  `idJenisCus` varchar(191) NOT NULL,
  `title` varchar(191) NOT NULL,
  `subTitle` varchar(191) NOT NULL,
  `image` varchar(191) NOT NULL,
  `keyImage` varchar(191) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `collabsproduk`
--

CREATE TABLE `collabsproduk` (
  `id` varchar(191) NOT NULL,
  `title` varchar(191) NOT NULL,
  `deskripsi` varchar(191) NOT NULL,
  `image` varchar(191) NOT NULL,
  `keyImage` varchar(191) NOT NULL,
  `isActive` tinyint(1) NOT NULL DEFAULT 1,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `company`
--

CREATE TABLE `company` (
  `id` varchar(191) NOT NULL,
  `title` varchar(191) NOT NULL,
  `logo` varchar(191) NOT NULL,
  `keyLogo` varchar(191) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `gallery`
--

CREATE TABLE `gallery` (
  `id` varchar(191) NOT NULL,
  `kategori` varchar(191) NOT NULL,
  `title` varchar(191) NOT NULL,
  `image` varchar(191) NOT NULL,
  `keyImage` varchar(191) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `gambar`
--

CREATE TABLE `gambar` (
  `id` varchar(191) NOT NULL,
  `kategori` varchar(191) NOT NULL,
  `title` varchar(191) NOT NULL,
  `image` varchar(191) NOT NULL,
  `keyImage` varchar(191) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `imgproduk`
--

CREATE TABLE `imgproduk` (
  `id` varchar(191) NOT NULL,
  `idProduk` varchar(191) NOT NULL,
  `image` varchar(191) NOT NULL DEFAULT '/produk.jpg',
  `keyImage` varchar(191) NOT NULL DEFAULT '/produk.jpg',
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `items`
--

CREATE TABLE `items` (
  `id` varchar(191) NOT NULL,
  `idKategoriProduk` varchar(191) NOT NULL,
  `idJenisProduk` varchar(191) NOT NULL,
  `idCollabsProduk` varchar(191) NOT NULL,
  `idSubProduk` varchar(191) NOT NULL,
  `idTipeSize` varchar(191) NOT NULL,
  `idSize` varchar(191) NOT NULL,
  `idProduk` varchar(191) NOT NULL,
  `isActive` tinyint(1) NOT NULL DEFAULT 1,
  `idCart` varchar(191) NOT NULL DEFAULT '',
  `idCheckout` varchar(191) NOT NULL DEFAULT '',
  `idTrans` varchar(191) NOT NULL DEFAULT '',
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `itemstokendisc`
--

CREATE TABLE `itemstokendisc` (
  `id` varchar(191) NOT NULL,
  `idToken` varchar(191) NOT NULL,
  `booked` varchar(191) NOT NULL DEFAULT '',
  `isActive` tinyint(1) NOT NULL DEFAULT 1,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `itemtransaksi`
--

CREATE TABLE `itemtransaksi` (
  `id` varchar(191) NOT NULL,
  `idUser` varchar(191) NOT NULL,
  `idTransaksi` varchar(191) NOT NULL,
  `title` varchar(191) NOT NULL DEFAULT '',
  `size` varchar(191) NOT NULL DEFAULT '',
  `berat` int(11) NOT NULL DEFAULT 0,
  `harga` int(11) NOT NULL DEFAULT 0,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `jeniscus`
--

CREATE TABLE `jeniscus` (
  `id` varchar(191) NOT NULL,
  `idCategoryCus` varchar(191) NOT NULL,
  `title` varchar(191) NOT NULL,
  `subTitle` varchar(191) NOT NULL,
  `image` varchar(191) NOT NULL,
  `keyImage` varchar(191) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `jenisproduk`
--

CREATE TABLE `jenisproduk` (
  `id` varchar(191) NOT NULL,
  `title` varchar(191) NOT NULL,
  `image` varchar(191) NOT NULL,
  `keyImage` varchar(191) NOT NULL,
  `isActive` tinyint(1) NOT NULL DEFAULT 1,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `kategoriproduk`
--

CREATE TABLE `kategoriproduk` (
  `id` varchar(191) NOT NULL,
  `title` varchar(191) NOT NULL,
  `image` varchar(191) NOT NULL,
  `keyImage` varchar(191) NOT NULL,
  `isActive` tinyint(1) NOT NULL DEFAULT 1,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `kurir`
--

CREATE TABLE `kurir` (
  `id` varchar(191) NOT NULL,
  `idProvince` varchar(191) NOT NULL,
  `idCity` varchar(191) NOT NULL,
  `idCompany` varchar(191) NOT NULL,
  `title` varchar(191) NOT NULL,
  `price` int(11) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `listsubclasscus`
--

CREATE TABLE `listsubclasscus` (
  `id` varchar(191) NOT NULL,
  `idCategoryCus` varchar(191) NOT NULL,
  `idJenisCus` varchar(191) NOT NULL,
  `idClassCus` varchar(191) NOT NULL,
  `idSubClassCus` varchar(191) NOT NULL,
  `title` varchar(191) NOT NULL,
  `image` varchar(191) NOT NULL,
  `keyImage` varchar(191) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `ori`
--

CREATE TABLE `ori` (
  `id` varchar(191) NOT NULL,
  `idOri` varchar(191) NOT NULL,
  `title` varchar(191) NOT NULL,
  `year` varchar(191) NOT NULL,
  `madeIn` varchar(191) NOT NULL,
  `productBy` varchar(191) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `ori`
--

INSERT INTO `ori` (`id`, `idOri`, `title`, `year`, `madeIn`, `productBy`, `createdAt`, `updatedAt`) VALUES
('cms44sh4g0001phqzentxia54', 'ttiilik', 'SUHE X IP United', '2025', 'Cianjur, WJ', 'SUHE Apparel Sport', '2026-07-28 04:03:47.248', '2026-07-28 04:04:51.175');

-- --------------------------------------------------------

--
-- Table structure for table `produk`
--

CREATE TABLE `produk` (
  `id` varchar(191) NOT NULL,
  `idKategoriProduk` varchar(191) NOT NULL,
  `idJenisProduk` varchar(191) NOT NULL,
  `idCollabsProduk` varchar(191) NOT NULL,
  `idSubProduk` varchar(191) NOT NULL,
  `idTipeSize` varchar(191) NOT NULL,
  `title` varchar(191) NOT NULL,
  `berat` int(11) NOT NULL,
  `harga` int(11) NOT NULL,
  `hargaDisc` int(11) NOT NULL DEFAULT 0,
  `percentDisc` int(11) NOT NULL DEFAULT 0,
  `discLabel` varchar(191) NOT NULL DEFAULT 'no',
  `status` varchar(191) NOT NULL DEFAULT 'on sale',
  `deskripsi` text NOT NULL,
  `isPajak` tinyint(1) NOT NULL,
  `isActive` tinyint(1) NOT NULL DEFAULT 1,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `province`
--

CREATE TABLE `province` (
  `id` varchar(191) NOT NULL,
  `title` varchar(191) NOT NULL,
  `kode` varchar(191) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `province`
--

INSERT INTO `province` (`id`, `title`, `kode`, `createdAt`, `updatedAt`) VALUES
('cmnx2lxz800024bh3usmdxvs9', 'Aceh', 'nad', '2026-04-13 10:49:30.692', '2026-04-13 10:49:30.692'),
('cmnx2md1t00034bh3123nm4op', 'Sumatera Utara', 'sumut', '2026-04-13 10:49:50.225', '2026-04-13 10:49:50.225'),
('cmnx2mmb000044bh315ddjuge', 'Sumatera Barat', 'sumbar', '2026-04-13 10:50:02.220', '2026-04-13 10:50:02.220'),
('cmnx2nesv00054bh3j1ul926h', 'Riau', 'riau', '2026-04-13 10:50:39.151', '2026-04-13 10:50:39.151'),
('cmnx2np1l00064bh3t1x4ykf7', 'Riau Kep.', 'rkp', '2026-04-13 10:50:52.426', '2026-04-13 10:50:52.426'),
('cmnx2o1wf00074bh3cggan4ho', 'Bengkulu', 'bkl', '2026-04-13 10:51:09.087', '2026-04-13 10:51:09.087'),
('cmnx2odol00084bh3qqyxs53e', 'Sumatera Selatan', 'sumsel', '2026-04-13 10:51:24.357', '2026-04-13 10:51:24.357'),
('cmnx2prmg00094bh34ucjuste', 'Jambi', 'jmb', '2026-04-13 10:52:29.080', '2026-04-13 10:52:29.080'),
('cmnx2q5n5000a4bh3daisrwm2', 'Bangka Belitung', 'babel', '2026-04-13 10:52:47.249', '2026-04-13 10:52:47.249'),
('cmnx2qgag000b4bh3kp6llhzu', 'Lampung', 'lmp', '2026-04-13 10:53:01.049', '2026-04-13 10:53:01.049'),
('cmnx2yd5h000c4bh3acnt1c1r', 'Jakarta', 'jkt', '2026-04-13 10:59:10.223', '2026-04-13 10:59:10.223'),
('cmnx2ylr0000d4bh3nto9a0ev', 'Banten', 'btn', '2026-04-13 10:59:21.372', '2026-04-13 10:59:21.372'),
('cmnx2yswp000e4bh305qo8n9d', 'Jawa Barat', 'jabar', '2026-04-13 10:59:30.649', '2026-04-13 10:59:30.649'),
('cmnx2z049000f4bh3a4nznkuh', 'Jawa Tengah', 'jateng', '2026-04-13 10:59:39.993', '2026-04-13 10:59:39.993'),
('cmnx2z87s000g4bh3sdq9fhd2', 'Yogyakarta', 'diy', '2026-04-13 10:59:50.488', '2026-04-13 10:59:50.488'),
('cmnx2zirn000h4bh3irryhkrs', 'Jawa Timur', 'jatim', '2026-04-13 11:00:04.163', '2026-04-13 11:00:04.163'),
('cmnx300as000i4bh3cfftoq3f', 'Bali', 'bli', '2026-04-13 11:00:26.884', '2026-04-13 11:00:26.884'),
('cmnx309l1000j4bh35ggkqo20', 'Nusa Tenggara Barat', 'ntb', '2026-04-13 11:00:38.917', '2026-04-13 11:00:38.917'),
('cmnx30gs3000k4bh3a0g3jc54', 'Nusa Tenggara Timur', 'ntt', '2026-04-13 11:00:48.243', '2026-04-13 11:00:48.243'),
('cmnx313uz000l4bh3b2drre6p', 'Kalimantan Barat', 'kalbar', '2026-04-13 11:01:18.155', '2026-04-13 11:01:18.155'),
('cmnx325y3000n4bh3jg9buy9o', 'Kalimantan Tengah', 'kalteng', '2026-04-13 11:02:07.515', '2026-04-13 11:02:07.515'),
('cmnx32dnp000o4bh3kgbm2yt2', 'Kalimantan Timur', 'kaltim', '2026-04-13 11:02:17.508', '2026-04-13 11:02:17.508'),
('cmnx335ly000p4bh3ofygtfe4', 'Kalimantan Selatan', 'kaltara', '2026-04-13 11:02:53.734', '2026-04-18 14:53:35.430'),
('cmnx33jv3000q4bh3kef7c8wv', 'Kalimantan Utara', 'kalut', '2026-04-13 11:03:12.207', '2026-04-13 11:03:12.207'),
('cmo4xel9f000c3xmscyiun255', 'Sulawesi Utara', 'sulut', '2026-04-18 22:45:58.946', '2026-04-18 22:45:58.946'),
('cmo4xf5g3000d3xmsp4el96b9', 'Gorontalo', 'grtl', '2026-04-18 22:46:25.107', '2026-04-18 22:46:25.107'),
('cmo4xflwc000e3xmsbc98gps2', 'Sulawesi Barat', 'sulbar', '2026-04-18 22:46:46.428', '2026-04-18 22:46:46.428'),
('cmo4xfyp8000f3xmsyov0ej4w', 'Sulawesi Tengah', 'sulteng', '2026-04-18 22:47:03.020', '2026-04-18 22:47:03.020'),
('cmo4xg745000g3xmsp5ji1vee', 'Sulawesi Selatan', 'sulsel', '2026-04-18 22:47:13.926', '2026-04-18 22:47:13.926'),
('cmo4xgvpn000h3xmsjdcukemt', 'Sulawesi Tenggara', 'sultara', '2026-04-18 22:47:45.802', '2026-04-18 22:47:45.802'),
('cmo4xh6ec000i3xmsocgor7cc', 'Maluku', 'mal', '2026-04-18 22:47:59.653', '2026-04-18 22:47:59.653'),
('cmo4xhd30000j3xms1ump4a1l', 'Maluku Utara', 'malut', '2026-04-18 22:48:08.316', '2026-04-18 22:48:08.316'),
('cmo4xhpp4000k3xmsvkho3bic', 'Papua Barat', 'papbar', '2026-04-18 22:48:24.663', '2026-04-18 22:48:24.663'),
('cmo4zw7yv005j3xms0ywjqrt1', 'Papua', 'pap', '2026-04-18 23:55:40.759', '2026-04-18 23:55:40.759'),
('cmo4zwgsz005k3xmsjjyg9bd0', 'Papua Tengah', 'papteng', '2026-04-18 23:55:52.211', '2026-04-18 23:55:52.211'),
('cmo4zwqcf005l3xmswh14g6t0', 'Papua Pegunungan', 'papeg', '2026-04-18 23:56:04.574', '2026-04-18 23:56:04.574'),
('cmo4zwy64005m3xmsyv1mswns', 'Papua Selatan', 'papsel', '2026-04-18 23:56:14.717', '2026-04-18 23:56:14.717'),
('cmo4zx9sx005n3xms0bza3kuh', 'Papua Barat Daya', 'papbd', '2026-04-18 23:56:29.793', '2026-04-18 23:56:29.793');

-- --------------------------------------------------------

--
-- Table structure for table `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(191) NOT NULL,
  `session_token` varchar(191) NOT NULL,
  `user_id` varchar(191) NOT NULL,
  `expires` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `size`
--

CREATE TABLE `size` (
  `id` varchar(191) NOT NULL,
  `idTipeSize` varchar(191) NOT NULL,
  `title` varchar(191) NOT NULL,
  `deskripsi` varchar(191) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `subclasscus`
--

CREATE TABLE `subclasscus` (
  `id` varchar(191) NOT NULL,
  `idCategoryCus` varchar(191) NOT NULL,
  `idJenisCus` varchar(191) NOT NULL,
  `idClassCus` varchar(191) NOT NULL,
  `title` varchar(191) NOT NULL,
  `subTitle` varchar(191) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `subproduk`
--

CREATE TABLE `subproduk` (
  `id` varchar(191) NOT NULL,
  `title` varchar(191) NOT NULL,
  `image` varchar(191) NOT NULL,
  `keyImage` varchar(191) NOT NULL,
  `isActive` tinyint(1) NOT NULL DEFAULT 1,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `tipesize`
--

CREATE TABLE `tipesize` (
  `id` varchar(191) NOT NULL,
  `title` varchar(191) NOT NULL,
  `image` varchar(191) NOT NULL,
  `keyImage` varchar(191) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `tokendisc`
--

CREATE TABLE `tokendisc` (
  `id` varchar(191) NOT NULL,
  `token` varchar(191) NOT NULL,
  `kategori` varchar(191) NOT NULL,
  `jumlah` int(11) NOT NULL,
  `forProduct` varchar(191) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `transaksiproduk`
--

CREATE TABLE `transaksiproduk` (
  `id` varchar(191) NOT NULL,
  `idUser` varchar(191) NOT NULL,
  `metodeBayar` varchar(191) NOT NULL,
  `nama` varchar(191) NOT NULL DEFAULT '',
  `email` varchar(191) NOT NULL DEFAULT '',
  `noTelp` varchar(191) NOT NULL DEFAULT '',
  `title` varchar(191) NOT NULL DEFAULT '',
  `harga` int(11) NOT NULL DEFAULT 0,
  `size` varchar(191) NOT NULL DEFAULT '',
  `qty` int(11) NOT NULL DEFAULT 0,
  `berat` int(11) NOT NULL DEFAULT 0,
  `keterangan` varchar(191) DEFAULT NULL,
  `ongkir` int(11) NOT NULL DEFAULT 0,
  `pajak` int(11) NOT NULL DEFAULT 0,
  `disc` int(11) NOT NULL DEFAULT 0,
  `total` int(11) NOT NULL DEFAULT 0,
  `kurir` varchar(191) DEFAULT NULL,
  `alamatKirim` varchar(191) DEFAULT NULL,
  `city` varchar(191) DEFAULT NULL,
  `hp` varchar(191) DEFAULT NULL,
  `resi` varchar(191) DEFAULT NULL,
  `updateKirim` varchar(191) NOT NULL DEFAULT 'belum',
  `statusBayar` varchar(191) NOT NULL DEFAULT 'pendahuluan',
  `pelunas` varchar(191) NOT NULL DEFAULT '',
  `gambarResi` varchar(191) DEFAULT NULL,
  `keyGambarResi` varchar(191) DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` varchar(191) NOT NULL,
  `name` varchar(191) NOT NULL,
  `email` varchar(191) NOT NULL,
  `email_verified` datetime(3) DEFAULT NULL,
  `image` varchar(191) NOT NULL DEFAULT '/user.jpg',
  `keyImage` varchar(191) NOT NULL DEFAULT '/user.jpg',
  `isActive` tinyint(1) NOT NULL DEFAULT 0,
  `password` varchar(191) DEFAULT NULL,
  `role` varchar(191) NOT NULL DEFAULT 'user',
  `diskon` int(11) NOT NULL DEFAULT 0,
  `kredit` int(11) NOT NULL DEFAULT 0,
  `poin` int(11) NOT NULL DEFAULT 0,
  `telp` varchar(191) DEFAULT NULL,
  `alamat` varchar(191) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `email_verified`, `image`, `keyImage`, `isActive`, `password`, `role`, `diskon`, `kredit`, `poin`, `telp`, `alamat`) VALUES
('cms44mix30000phqzaooqf0mk', 'suhendi', 'suhendidahlan1997@gmail.com', NULL, '/user.jpg', '/user.jpg', 1, '$2a$10$lMIAAcVPFvYfvYAF7o6Ykee3IeKo7h/bRGwqbAm5KbTrbhDjdxDVa', 'admin', 0, 0, 0, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `verification_tokens`
--

CREATE TABLE `verification_tokens` (
  `identifier` varchar(191) NOT NULL,
  `token` varchar(191) NOT NULL,
  `expires` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `youtube`
--

CREATE TABLE `youtube` (
  `id` varchar(191) NOT NULL,
  `kategori` varchar(191) NOT NULL,
  `title` varchar(191) NOT NULL,
  `kode` varchar(191) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `_prisma_migrations`
--

CREATE TABLE `_prisma_migrations` (
  `id` varchar(36) NOT NULL,
  `checksum` varchar(64) NOT NULL,
  `finished_at` datetime(3) DEFAULT NULL,
  `migration_name` varchar(255) NOT NULL,
  `logs` text DEFAULT NULL,
  `rolled_back_at` datetime(3) DEFAULT NULL,
  `started_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `applied_steps_count` int(10) UNSIGNED NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `_prisma_migrations`
--

INSERT INTO `_prisma_migrations` (`id`, `checksum`, `finished_at`, `migration_name`, `logs`, `rolled_back_at`, `started_at`, `applied_steps_count`) VALUES
('f41762eb-e7a8-4995-a3c0-863a1979597a', 'a0b38a55ef2e3738a0c903fd62a21043e1f8a5729d17c95dac1faf95f42557d7', '2026-07-28 03:44:52.510', '20260728034452_suhe', NULL, NULL, '2026-07-28 03:44:52.049', 1);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `aboutus`
--
ALTER TABLE `aboutus`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `accounts`
--
ALTER TABLE `accounts`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `accounts_provider_provider_account_id_key` (`provider`,`provider_account_id`),
  ADD KEY `accounts_user_id_fkey` (`user_id`);

--
-- Indexes for table `artikel`
--
ALTER TABLE `artikel`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `boardcommittee`
--
ALTER TABLE `boardcommittee`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `categorycus`
--
ALTER TABLE `categorycus`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `city`
--
ALTER TABLE `city`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `classcus`
--
ALTER TABLE `classcus`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `collabsproduk`
--
ALTER TABLE `collabsproduk`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `company`
--
ALTER TABLE `company`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `gallery`
--
ALTER TABLE `gallery`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `gambar`
--
ALTER TABLE `gambar`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `imgproduk`
--
ALTER TABLE `imgproduk`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `items`
--
ALTER TABLE `items`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `itemstokendisc`
--
ALTER TABLE `itemstokendisc`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `itemtransaksi`
--
ALTER TABLE `itemtransaksi`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `jeniscus`
--
ALTER TABLE `jeniscus`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `jenisproduk`
--
ALTER TABLE `jenisproduk`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `kategoriproduk`
--
ALTER TABLE `kategoriproduk`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `kurir`
--
ALTER TABLE `kurir`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `listsubclasscus`
--
ALTER TABLE `listsubclasscus`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `ori`
--
ALTER TABLE `ori`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `ori_idOri_key` (`idOri`);

--
-- Indexes for table `produk`
--
ALTER TABLE `produk`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `province`
--
ALTER TABLE `province`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `sessions_session_token_key` (`session_token`),
  ADD KEY `sessions_user_id_fkey` (`user_id`);

--
-- Indexes for table `size`
--
ALTER TABLE `size`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `subclasscus`
--
ALTER TABLE `subclasscus`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `subproduk`
--
ALTER TABLE `subproduk`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `tipesize`
--
ALTER TABLE `tipesize`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `tokendisc`
--
ALTER TABLE `tokendisc`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `tokenDisc_token_key` (`token`);

--
-- Indexes for table `transaksiproduk`
--
ALTER TABLE `transaksiproduk`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_key` (`email`);

--
-- Indexes for table `verification_tokens`
--
ALTER TABLE `verification_tokens`
  ADD UNIQUE KEY `verification_tokens_identifier_token_key` (`identifier`,`token`);

--
-- Indexes for table `youtube`
--
ALTER TABLE `youtube`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `_prisma_migrations`
--
ALTER TABLE `_prisma_migrations`
  ADD PRIMARY KEY (`id`);

--
-- Constraints for dumped tables
--

--
-- Constraints for table `accounts`
--
ALTER TABLE `accounts`
  ADD CONSTRAINT `accounts_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `sessions`
--
ALTER TABLE `sessions`
  ADD CONSTRAINT `sessions_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
