import {HeadTestEgg, HeadTestRound, PoseFocusV1, PoseFocusV2} from './films/inkline/PoseFocus';
import {PoseSheet, POSE_SHEET_S} from './films/inkline/PoseSheet';
import React from 'react';
import {Composition, Still} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {HazeFilm, hazeTimeline} from './films/haze/HazeFilm';
import {BudgetFilm, budgetTimeline} from './films/budget/BudgetFilm';
import {BajetFilm, bajetTimeline} from './films/bajet2027/BajetFilm';
import {F1Film, f1Timeline} from './films/f1sepang/F1Film';
import {BrandLockup, BrandProfile, BrandSting} from './films/brand/Brand';
import {GajiFilm, gajiTimeline} from './films/gajimin/GajiFilm';
import {JerebuFilm, jerebuTimeline} from './films/jerebu/JerebuFilm';
import {CukaiFilm, cukaiTimeline} from './films/cukai/CukaiFilm';
import {BilFilm, bilTimeline} from './films/bil/BilFilm';
import {SpmFilm, spmTimeline} from './films/spm/SpmFilm';
import {PerdaFilm, perdaTimeline} from './films/perda/PerdaFilm';
import {JerebuyaFilm, jerebuyaTimeline} from './films/jerebuya/JerebuyaFilm';
import {NajibFilm, najibTimeline} from './films/najib/NajibFilm';
import {CH, CW, JerebuSyarikat} from './films/carousel/JerebuSyarikat';
import {SaraFilm, saraTimeline} from './films/sara/SaraFilm';
import {BajetDuitFilm, bajetDuitTimeline} from './films/bajet/BajetFilm';
import {BudiFilm, budiTimeline} from './films/budi/BudiFilm';
import {LcsFilm, lcsTimeline} from './films/lcs/LcsFilm';
import {GigFilm, gigTimeline} from './films/gig/GigFilm';
import {MyanmarFilm, myanmarTimeline} from './films/myanmar/MyanmarFilm';
import {DnaaFilm, dnaaTimeline} from './films/dnaa/DnaaFilm';
import {MelakaFilm, melakaTimeline} from './films/melaka/MelakaFilm';
import {HadFilm, hadTimeline} from './films/hadpm/HadFilm';
import {CsaFilm, csaTimeline} from './films/csa/CsaFilm';
import {RanauFilm, ranauTimeline} from './films/ranau/RanauFilm';
import {MafiaFilm, mafiaTimeline} from './films/mafia/MafiaFilm';
import {NepalFilm, nepalTimeline} from './films/nepal/NepalFilm';
import {RadarScam, RadarTudm} from './films/radar/stories';
import {RadarFa50, RadarRiyadh, RadarZahid} from './films/radar/stories_intl';
import {RadarSijil} from './films/radar/stories_local2';
import {RadarSkamPahang, RadarSkamPahangPhonk} from './films/radar/stories_scam2';
import {RadarPetir, RadarPetirAtmos} from './films/radar/stories_petir';
import {RadarMas, RadarMasSkins} from './films/radar/stories_mas';
import {RadarSekolahBukaDesire} from './films/radar/stories_sekolah';
import {RadarSekolahBukaBold} from './films/radar/stories_sekolah2';
import {RadarSekolahTutup} from './films/radar/stories_sekolah3';
import {RadarPasirGudang} from './films/radar/stories_pg';
import {RadarPasirGudangGrammar} from './films/radar/stories_pg_grammar';
import {RadarSawitFahmi} from './films/radar/stories_sawit';
import {RadarSawitFahmiV2} from './films/radar/stories_sawit_v2';

import {KV_MOCK_S, KvMock} from './films/kvmock/KvMock';
import {SAMPLE_S, SampleHargaSebenar, SampleSilapData} from './films/belltakesample/Samples';
import {INK_RTS_S, InkRtsSample} from './films/inkline/RtsSample';
import {FIGURE_STUDY_S, FigureStudy} from './films/inkline/FigureStudy';
import {CITY_TEST_S, CityTest} from './films/inkline/CityTest';
import {CATALOGUE_S, Catalogue} from './films/inkline/kit/Catalogue';
import {TownAtlas, calculateAtlas} from './films/inkline/TownAtlas';
import {COVER_DEMO_S, CoverDemo} from './films/kvmock/CoverDemo';
import {BOARD_H, BOARD_W, KV_BOARD_S, KvBoard} from './films/kvmock/KvBoard';
import {RadarBungkusan} from './films/radar/stories_bungkusan';
import {RadarBantuanPrabowo} from './films/radar/stories_bantuan';
import {RadarMasSambung} from './films/radar/stories_mas2';
import {RadarMasSambungV2} from './films/radar/stories_mas3';
import {RadarRon95Air} from './films/radar/stories_ron95';
import {RadarTnbBitcoin} from './films/radar/stories_tnb';
import {TnbHouseStill} from './films/radar/tnb/HouseStill';
import {RadarBbintangAi} from './films/radar/stories_bbintang';
import {BbCoverStill} from './films/radar/bbintang/CoverStill';
import {RadarScamIskandar} from './films/radar/stories_scamjb';
import {RadarAiSeremban} from './films/radar/stories_aiseremban';
import {RadarSirehRohingya} from './films/radar/stories_sireh';
import {RadarWhatsappEkyc} from './films/radar/stories_whatsapp';
import {RadarRobloxRekrut} from './films/radar/stories_roblox';
import {RadarGajahOsaka} from './films/radar/stories_gajah';
import {EcrlTrainStill} from './films/radar/ecrl/TrainStill';
import {RadarEcrlTambang} from './films/radar/stories_ecrl';
import {RadarDeraIndonesia} from './films/radar/stories_dera';
import {RadarPnStay} from './films/radar/stories_pnstay';
import {RadarThHibah} from './films/radar/stories_th';
import {RadarYunaa} from './films/radar/stories_yunaa';
import {RadarPudu} from './films/radar/stories_pudu';
import {PontianCoverStill, RadarPontian} from './films/radar/stories_pontian';
import {RadarSwkBubar} from './films/radar/stories_swkbubar';
import {RadarSealDemoKet, RadarSealDemoSwk, SealSheet, TerritoryLab} from './films/radar/stories_sealdemo';
import {AmbulansCoverStill, RadarAmbulans} from './films/radar/stories_ambulans';
import {AmbulansCoverStillV2, RadarAmbulansV2} from './films/radar/stories_ambulans2';
import {MonsunCoverStill, RadarMonsun} from './films/radar/stories_monsun';
import {KetaminCoverStill, RadarKetamin} from './films/radar/stories_ketamin';
import {GigCoverStill, RadarGig} from './films/radar/stories_gig';
import {RadarTanah, TanahCoverStill} from './films/radar/stories_tanah';
import {RadarTahanan} from './films/radar/stories_tahanan';
import {RadarNafkah} from './films/radar/stories_nafkah';
import {RadarStra} from './films/radar/stories_stra';
import {RadarTeksi} from './films/radar/stories_teksi';
import {RadarLesen} from './films/radar/stories_lesen';
import {LpgCoverStill, RadarLpg} from './films/radar/stories_lpg';
import {RadarLpgTall} from './films/radar/stories_lpg_tall';
import {RadarLpgLocator} from './films/radar/stories_lpg_locator';
import {RadarSld, SldCoverStill} from './films/radar/stories_sld';
import {RadarZetrix, ZetrixCoverStill} from './films/radar/stories_zetrix';
import {RadarUmrahTransit, UmrahCoverStill} from './films/radar/stories_umrah';
import {PolisCoverStill, RadarPolis2097} from './films/radar/stories_polis';
import {CipCoverStill, RadarCipKlia} from './films/radar/stories_cip';
import {RadarTunaiBsi, TunaiCoverStill} from './films/radar/stories_tunai';
import {MruCoverStill, RadarMauritius} from './films/radar/stories_mauritius';
import {RadarSindiketKerinchi} from './films/radar/stories_sindiket';
import {RadarBanjir} from './films/radar/stories_banjir';
import {AyamCoverStill, RadarAyam} from './films/radar/stories_ayam';
import {RadarKbSentral} from './films/radar/stories_kbsentral';
import {RadarYaman} from './films/radar/stories_yaman';
import {RadarImigresen} from './films/radar/stories_imigresen';
import {RadarKinabalu} from './films/radar/stories_kinabalu';
import {RadarStateDive} from './films/radar/stories_state_dive';
import {RadarDemoCalm, RadarDemoDay, RadarDemoNight} from './films/radar/demo/missionDemo';
import {RadarFa50Tiba} from './films/radar/stories_fa50tiba';
import {RadarPrnMelaka} from './films/radar/stories_prnmelaka';
import {RadarGajiKilang} from './films/radar/stories_gajikilang';
import {RadarPakistan130} from './films/radar/stories_pakistan130';
import {RadarPangan33} from './films/radar/stories_pangan33';
import {RadarAkps} from './films/radar/stories_akps';
import {RadarDoktor750} from './films/radar/stories_doktor750';
import {RadarKahwin} from './films/radar/stories_kahwin';
import {RadarUnhcr} from './films/radar/stories_unhcr';
import {RadarSubang} from './films/radar/stories_subang';
import {RadarPerkeso} from './films/radar/stories_perkeso';
import {RadarPiupiu} from './films/radar/stories_piupiu';
import {RadarRon95Bayar} from './films/radar/stories_ron95bayar';
import {RadarOpr} from './films/radar/stories_opr';
import {RadarWargaEmas} from './films/radar/stories_wargaemas';
import {RadarScamSarawak} from './films/radar/stories_scamsarawak';
import {RadarCopImigresen} from './films/radar/stories_copimigresen';
import {RadarCopImigresen30} from './films/radar/stories_copimigresen_30';
import {RadarBanjirKs} from './films/radar/stories_banjirks';
import {RadarBanjirPp} from './films/radar/stories_banjirpp';
import {RadarKonvoi} from './films/radar/stories_konvoi';
import {RadarRoti} from './films/radar/stories_roti';
import {RadarHiburan} from './films/radar/stories_hiburan';
import {RadarPertak} from './films/radar/stories_pertak';
import {RadarRompin} from './films/radar/stories_rompin';
import {RadarNajibTahanan} from './films/radar/stories_najibtahanan';
import {RadarNajibHari} from './films/radar/stories_najibhari';
import {RadarHujan} from './films/radar/stories_hujan';
import {RadarFibre} from './films/radar/stories_fibre';
import {RadarSiber} from './films/radar/stories_siber';
import {RadarBabi} from './films/radar/stories_babi';
import {RadarScamBp} from './films/radar/stories_scambp';
import {RadarGkmp} from './films/radar/stories_gkmp';
import {RadarKepong} from './films/radar/stories_kepong';
import {RadarSpmTampar} from './films/radar/stories_spmtampar';
import {RadarHpg} from './films/radar/stories_hpg';
import {RadarMerlimau} from './films/radar/stories_merlimau';
import {RadarKatil} from './films/radar/stories_katil';
import {RadarYaba} from './films/radar/stories_yaba';
import {RadarHungary} from './films/radar/stories_hungary';
import {RadarBanjir14} from './films/radar/stories_banjir14';
import {RadarRacing} from './films/radar/stories_racing';
import {GkmpSlipStill} from './films/radar/gkmp/Slip';
import {WargaEmasChairStill} from './films/radar/wargaemas/ChairStill';
import {RadarSusuBayi} from './films/radar/stories_susubayi';
import {SusuReceiptStill} from './films/radar/susubayi/Receipt';
import {RadarNajibRumah} from './films/radar/stories_najibrumah';
import {Ron95CarStill} from './films/radar/ron95bayar/CarStill';
import {PiupiuRoomStill} from './films/radar/piupiu/RoomStill';
import {PaipFilm, paipTimeline} from './films/paip/PaipFilm';
import {WangFilm, wangTimeline} from './films/wang/WangFilm';
import {SiberFilm, siberTimeline} from './films/siber/SiberFilm';
import {BrFilm, brTimeline} from './films/bankrakyat/BrFilm';
import {U16Film, u16Timeline} from './films/umur16/U16Film';
import {DcFilm, dcTimeline} from './films/datacentre/DcFilm';
import {MatrikFilm, matrikTimeline} from './films/matrik/MatrikFilm';
import {PolitikFilm, politikTimeline} from './films/politik/PolitikFilm';
import {AfaFilm, afaTimeline} from './films/afa/AfaFilm';
import {CipFokusFilm, cipFokusTimeline} from './films/cipfokus/CipFokusFilm';
import {PilihanRayaFilm, pilihanRayaTimeline} from './films/pilihanraya/PilihanRayaFilm';
import {MasFilm, masTimeline} from './films/mas/MasFilm';
import {RadarDunia} from './films/radar/stories_dunia';
import {RadarDuniaV2} from './films/radar/stories_dunia2';
import {RadarDuniaV3} from './films/radar/stories_dunia3';
import {RadarDunia12} from './films/radar/stories_dunia12';
import {SirehFarmStill} from './films/radar/sireh/FarmStill';
import {RadarGst} from './films/radar/stories_gst';
import {RadarSamanPrabowoIce} from './films/radar/stories_saman';
import {RadarFireflyIce} from './films/radar/stories_firefly';
import {RadarGurun} from './films/radar/stories_gurun';
import {RadarLaosJet} from './films/radar/stories_laos';
import {RadarLaosJetV2} from './films/radar/stories_laos2';
import {RadarSarawakChong} from './films/radar/stories_sarawak';
import {RadarSarawakChongV2} from './films/radar/stories_sarawak2';
import {KupasIntroPisa} from './films/kupas/pisa';
import {Pisa1Film, pisa1Timeline} from './films/kupas/pisa1/Pisa1Film';
import {Pisa2Film, pisa2Timeline} from './films/kupas/pisa2/Pisa2Film';
import {Pisa3Film, pisa3Timeline} from './films/kupas/pisa3/Pisa3Film';
import {Pisa4Film, pisa4Timeline} from './films/kupas/pisa4/Pisa4Film';
import {RadarPerak, RadarPerakGodfather} from './films/radar/stories_perak';
import {RadarKtm, RadarKtmPhonk} from './films/radar/stories_ktm';
import {RadarSyabu, RadarSyabuPhonk} from './films/radar/stories_syabu';
import {RadarJerebuSyarikat, RadarJerebuSyarikatPhonk} from './films/radar/stories_jerebu2';
import {SeaFilm, seaTimeline} from './films/seagames/SeaFilm';
import {UmrahFilm, umrahTimeline} from './films/umrah/UmrahFilm';
import {KeldaiFilm, keldaiTimeline} from './films/keldai/KeldaiFilm';
import {PnRosFilm, pnRosTimeline} from './films/pnros/PnRosFilm';
import {BEAT_DEMO_S, BeatDemo} from './films/beatdemo/BeatDemo';
import {MOTION_TEST_S, MotionTest} from './films/motiontest/MotionTest';
import {GrammarEngineDemo, engineDemoLines} from './films/motiontest/EngineDemo';
import {engineDemoCoverS} from './films/motiontest/EngineDemo';
import {GrammarEngineBeatDemo} from './films/motiontest/EngineBeatDemo';
import {RadarSawitFahmiBeats} from './films/radar/stories_sawit_beats';
import {silentTimeline} from './components/silent/SilentFilm';
import {WORLD_TEST_S, WorldTest} from './films/perancis/WorldTest';
import {PerancisFilm, perancisTimeline} from './films/perancis/PerancisFilm';
import {WazeFilm, wazeTimeline} from './films/waze/WazeFilm';
import {TrenFilm, trenTimeline} from './films/tren/TrenFilm';
import {ThFilm, thTimeline} from './films/th/ThFilm';
import {BLENDER_PILOT_S, BlenderPilot} from './films/blenderpilot/BlenderPilot';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="BlenderPilot" component={BlenderPilot} durationInFrames={BLENDER_PILOT_S * FPS} fps={FPS} width={W} height={H} />
    <Composition id="BeatDemo" component={BeatDemo} durationInFrames={Math.round(BEAT_DEMO_S * FPS)} fps={FPS} width={W} height={H} defaultProps={{clicks: false}} />
    <Composition id="GrammarEngineDemo" component={GrammarEngineDemo} durationInFrames={silentTimeline(engineDemoLines, FPS, engineDemoCoverS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
    <Composition id="GrammarEngineBeatDemo" component={GrammarEngineBeatDemo} durationInFrames={silentTimeline(engineDemoLines, FPS, engineDemoCoverS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
    <Composition id="RadarSawitFahmiBeats" component={RadarSawitFahmiBeats} durationInFrames={RadarSawitFahmiBeats.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="MotionTest" component={MotionTest} durationInFrames={MOTION_TEST_S * FPS} fps={FPS} width={1920} height={1080} />
    <Composition id="HazeFilm" component={HazeFilm} durationInFrames={hazeTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS}} />
    <Composition id="Budget2027" component={BudgetFilm} durationInFrames={budgetTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS}} />
    <Composition id="F1Sepang" component={F1Film} durationInFrames={f1Timeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS}} />
    <Composition id="Bajet2027" component={BajetFilm} durationInFrames={bajetTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS}} />
    <Composition id="GajiMinimum" component={GajiFilm} durationInFrames={gajiTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS}} />
    <Composition id="JerebuSekolah" component={JerebuFilm} durationInFrames={jerebuTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS}} />
    <Composition id="CukaiBajet2027" component={CukaiFilm} durationInFrames={cukaiTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS}} />
    <Composition id="BilOktober" component={BilFilm} durationInFrames={bilTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
    <Composition id="FokusSpmJerebu" component={SpmFilm} durationInFrames={spmTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
    <Composition id="FokusPerancis" component={PerancisFilm} durationInFrames={perancisTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
    <Composition id="PerancisWorldTest" component={WorldTest} durationInFrames={Math.round(WORLD_TEST_S * FPS)} fps={FPS} width={W} height={H} defaultProps={{fps: FPS}} />
    <Composition id="FokusWaze" component={WazeFilm} durationInFrames={wazeTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
    <Composition id="FokusTren" component={TrenFilm} durationInFrames={trenTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
    <Composition id="FokusCsa" component={CsaFilm} durationInFrames={csaTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
    <Composition id="FokusRanau" component={RanauFilm} durationInFrames={ranauTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
    <Composition id="FokusMas" component={MasFilm} durationInFrames={masTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
    <Composition id="FokusPaip" component={PaipFilm} durationInFrames={paipTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
    <Composition id="FokusWang" component={WangFilm} durationInFrames={wangTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
    <Composition id="FokusPilihanRaya" component={PilihanRayaFilm} durationInFrames={pilihanRayaTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
    <Composition id="FokusSiber" component={SiberFilm} durationInFrames={siberTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
    <Composition id="FokusBankRakyat" component={BrFilm} durationInFrames={brTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
    <Composition id="FokusUmur16" component={U16Film} durationInFrames={u16Timeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
    <Composition id="FokusPusatData" component={DcFilm} durationInFrames={dcTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
    <Composition id="FokusMatrik" component={MatrikFilm} durationInFrames={matrikTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
    <Composition id="FokusPolitik24" component={PolitikFilm} durationInFrames={politikTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
    <Composition id="FokusAfa" component={AfaFilm} durationInFrames={afaTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
    <Composition id="FokusCip" component={CipFokusFilm} durationInFrames={cipFokusTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
    <Composition id="FokusTh" component={ThFilm} durationInFrames={thTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
    <Composition id="FokusPerda" component={PerdaFilm} durationInFrames={perdaTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
    <Composition id="JerebuYaTapi" component={JerebuyaFilm} durationInFrames={jerebuyaTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
    <Composition id="NajibBelumPulang" component={NajibFilm} durationInFrames={najibTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
    <Composition id="JerebuYaTapiPhonk" component={JerebuyaFilm} durationInFrames={jerebuyaTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: false}} />
    <Composition id="CarouselJerebuSyarikat" component={JerebuSyarikat} durationInFrames={6} fps={1} width={CW} height={CH} />
    <Composition id="MyanmarPulang" component={MyanmarFilm} durationInFrames={myanmarTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS}} />
    <Composition id="DnaaRekod" component={DnaaFilm} durationInFrames={dnaaTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS}} />
    <Composition id="PrnMelaka" component={MelakaFilm} durationInFrames={melakaTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS}} />
    <Composition id="HadTempohPM" component={HadFilm} durationInFrames={hadTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS}} />
    <Composition id="MafiaKorporat" component={MafiaFilm} durationInFrames={mafiaTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS}} />
    <Composition id="Nepal54Hilang" component={NepalFilm} durationInFrames={nepalTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS}} />
    <Composition id="SukanSea2027" component={SeaFilm} durationInFrames={seaTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS}} />
    <Composition id="UmrahTangguh" component={UmrahFilm} durationInFrames={umrahTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS}} />
    <Composition id="KeldaiTelegram" component={KeldaiFilm} durationInFrames={keldaiTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
    <Composition id="PnRosDigantung" component={PnRosFilm} durationInFrames={pnRosTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
    <Composition id="GigRm160" component={GigFilm} durationInFrames={gigTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS}} />
    <Composition id="LcsSiapaPutuskan" component={LcsFilm} durationInFrames={lcsTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS}} />
    <Composition id="Budi95Kuota" component={BudiFilm} durationInFrames={budiTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS}} />
    <Composition id="BajetKeManaDuit" component={BajetDuitFilm} durationInFrames={bajetDuitTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS}} />
    <Composition id="StrSara2027" component={SaraFilm} durationInFrames={saraTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS}} />
    <Composition id="RadarScam" component={RadarScam} durationInFrames={RadarScam.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: false}} />
    <Composition id="RadarTudm" component={RadarTudm} durationInFrames={RadarTudm.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: false}} />
    <Composition id="RadarRiyadh" component={RadarRiyadh} durationInFrames={RadarRiyadh.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: false}} />
    <Composition id="RadarZahid" component={RadarZahid} durationInFrames={RadarZahid.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: false}} />
    <Composition id="RadarFa50" component={RadarFa50} durationInFrames={RadarFa50.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarSijil" component={RadarSijil} durationInFrames={RadarSijil.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarSkamPahang" component={RadarSkamPahang} durationInFrames={RadarSkamPahang.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarSkamPahangPhonk" component={RadarSkamPahangPhonk} durationInFrames={RadarSkamPahangPhonk.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: false}} />
    <Composition id="RadarPetir" component={RadarPetir} durationInFrames={RadarPetir.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarPetirAtmos" component={RadarPetirAtmos} durationInFrames={RadarPetirAtmos.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: false}} />
    <Composition id="RadarMas" component={RadarMas} durationInFrames={RadarMas.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarMasSkins" component={RadarMasSkins} durationInFrames={RadarMasSkins.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: false}} />
    <Composition id="RadarSekolahBukaDesire" component={RadarSekolahBukaDesire} durationInFrames={RadarSekolahBukaDesire.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: false}} />
    <Composition id="RadarSekolahBukaBold" component={RadarSekolahBukaBold} durationInFrames={RadarSekolahBukaBold.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: false}} />
    <Composition id="RadarSekolahTutup" component={RadarSekolahTutup} durationInFrames={RadarSekolahTutup.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarPasirGudang" component={RadarPasirGudang} durationInFrames={RadarPasirGudang.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="KvBoard" component={KvBoard} durationInFrames={KV_BOARD_S * FPS} fps={FPS} width={BOARD_W} height={BOARD_H} />
    <Composition id="RadarCoverDemo" component={CoverDemo} durationInFrames={COVER_DEMO_S * FPS} fps={FPS} width={W} height={H} />
    <Composition id="SampleHargaSebenar" component={SampleHargaSebenar} durationInFrames={SAMPLE_S * FPS} fps={FPS} width={W} height={H} />
    <Composition id="SampleSilapData" component={SampleSilapData} durationInFrames={SAMPLE_S * FPS} fps={FPS} width={W} height={H} />
    <Composition id="InkRtsSample" component={InkRtsSample} durationInFrames={INK_RTS_S * FPS} fps={FPS} width={W} height={H} />
    <Composition id="FigureStudy" component={FigureStudy} durationInFrames={FIGURE_STUDY_S * FPS} fps={FPS} width={W} height={H} />
    <Composition id="PoseSheet" component={PoseSheet} durationInFrames={POSE_SHEET_S * FPS} fps={FPS} width={W} height={H} />
    <Composition id="PoseFocusV1" component={PoseFocusV1} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="PoseFocusV2" component={PoseFocusV2} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="HeadTestRound" component={HeadTestRound} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="HeadTestEgg" component={HeadTestEgg} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="CityTest" component={CityTest} durationInFrames={CITY_TEST_S * FPS} fps={FPS} width={W} height={H} />
    <Composition id="KitCatalogue" component={Catalogue} durationInFrames={CATALOGUE_S * FPS} fps={FPS} width={W} height={H} />
    <Composition id="TownAtlas" component={TownAtlas} durationInFrames={1} fps={FPS} width={W} height={H} defaultProps={{towns: [], set: 'towns' as const}} calculateMetadata={calculateAtlas} />
    <Composition id="VillageAtlas" component={TownAtlas} durationInFrames={1} fps={FPS} width={W} height={H} defaultProps={{towns: [], set: 'villages' as const}} calculateMetadata={calculateAtlas} />
    <Composition id="KvMock" component={KvMock} durationInFrames={KV_MOCK_S * FPS} fps={FPS} width={W} height={H} />

    <Composition id="RadarSawitFahmiV2" component={RadarSawitFahmiV2} durationInFrames={Math.round(RadarSawitFahmiV2.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarSawitFahmi" component={RadarSawitFahmi} durationInFrames={RadarSawitFahmi.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarBungkusan" component={RadarBungkusan} durationInFrames={RadarBungkusan.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarBantuanPrabowo" component={RadarBantuanPrabowo} durationInFrames={RadarBantuanPrabowo.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarMasSambung" component={RadarMasSambung} durationInFrames={Math.round(RadarMasSambung.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarMasSambungV2" component={RadarMasSambungV2} durationInFrames={Math.round(RadarMasSambungV2.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarRon95Air" component={RadarRon95Air} durationInFrames={Math.round(RadarRon95Air.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarTnbBitcoin" component={RadarTnbBitcoin} durationInFrames={Math.round(RadarTnbBitcoin.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Still id="GkmpSlipStill" component={GkmpSlipStill} width={1080} height={900} />
    <Still id="TnbHouseStill" component={TnbHouseStill} width={1080} height={1000} />
    <Composition id="RadarBbintangAi" component={RadarBbintangAi} durationInFrames={Math.round(RadarBbintangAi.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Still id="BbCoverStill" component={BbCoverStill} width={1080} height={1920} />
    <Composition id="RadarScamIskandar" component={RadarScamIskandar} durationInFrames={Math.round(RadarScamIskandar.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarAiSeremban" component={RadarAiSeremban} durationInFrames={Math.round(RadarAiSeremban.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarSirehRohingya" component={RadarSirehRohingya} durationInFrames={Math.round(RadarSirehRohingya.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Still id="SirehFarmStill" component={SirehFarmStill} width={1080} height={1920} />
    <Composition id="RadarWhatsappEkyc" component={RadarWhatsappEkyc} durationInFrames={Math.round(RadarWhatsappEkyc.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarRobloxRekrut" component={RadarRobloxRekrut} durationInFrames={Math.round(RadarRobloxRekrut.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarGajahOsaka" component={RadarGajahOsaka} durationInFrames={Math.round(RadarGajahOsaka.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Still id="EcrlTrainStill" component={EcrlTrainStill} width={1080} height={1100} />
    <Composition id="RadarDeraIndonesia" component={RadarDeraIndonesia} durationInFrames={Math.round(RadarDeraIndonesia.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarPnStay" component={RadarPnStay} durationInFrames={Math.round(RadarPnStay.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarThHibah" component={RadarThHibah} durationInFrames={Math.round(RadarThHibah.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarYunaa" component={RadarYunaa} durationInFrames={Math.round(RadarYunaa.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarPudu" component={RadarPudu} durationInFrames={Math.round(RadarPudu.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarPontian" component={RadarPontian} durationInFrames={Math.round(RadarPontian.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Still id="PontianCoverStill" component={PontianCoverStill} width={1080} height={1920} />
    <Composition id="RadarSwkBubar" component={RadarSwkBubar} durationInFrames={Math.round(RadarSwkBubar.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarSealDemoSwk" component={RadarSealDemoSwk} durationInFrames={Math.round(RadarSealDemoSwk.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Still id="SealSheet" component={SealSheet} width={W} height={H} />
    <Composition id="TerritoryLab" component={TerritoryLab} durationInFrames={240} fps={FPS} width={W} height={H} defaultProps={{place: 'Sarawak', style: 'fill' as const, lat: 2.6, lon: 113.2, alt: 2600}} />
    <Composition id="RadarSealDemoKet" component={RadarSealDemoKet} durationInFrames={Math.round(RadarSealDemoKet.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarAmbulans" component={RadarAmbulans} durationInFrames={Math.round(RadarAmbulans.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Still id="AmbulansCoverStill" component={AmbulansCoverStill} width={1080} height={1920} />
    <Composition id="RadarAmbulansV2" component={RadarAmbulansV2} durationInFrames={Math.round(RadarAmbulansV2.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Still id="AmbulansCoverStillV2" component={AmbulansCoverStillV2} width={1080} height={1920} />
    <Composition id="RadarMonsun" component={RadarMonsun} durationInFrames={Math.round(RadarMonsun.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Still id="MonsunCoverStill" component={MonsunCoverStill} width={1080} height={1920} />
    <Composition id="RadarKetamin" component={RadarKetamin} durationInFrames={Math.round(RadarKetamin.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Still id="KetaminCoverStill" component={KetaminCoverStill} width={1080} height={1920} />
    <Composition id="RadarGig" component={RadarGig} durationInFrames={Math.round(RadarGig.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Still id="GigCoverStill" component={GigCoverStill} width={1080} height={1920} />
    <Composition id="RadarTanah" component={RadarTanah} durationInFrames={Math.round(RadarTanah.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Still id="TanahCoverStill" component={TanahCoverStill} width={1080} height={1920} />
    <Composition id="RadarTahanan" component={RadarTahanan} durationInFrames={Math.round(RadarTahanan.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarNafkah" component={RadarNafkah} durationInFrames={Math.round(RadarNafkah.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarStra" component={RadarStra} durationInFrames={Math.round(RadarStra.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarTeksi" component={RadarTeksi} durationInFrames={Math.round(RadarTeksi.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarLesen" component={RadarLesen} durationInFrames={Math.round(RadarLesen.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarLpg" component={RadarLpg} durationInFrames={Math.round(RadarLpg.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarLpgTall" component={RadarLpgTall} durationInFrames={Math.round(RadarLpgTall.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarLpgLocator" component={RadarLpgLocator} durationInFrames={Math.round(RadarLpgLocator.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Still id="LpgCoverStill" component={LpgCoverStill} width={1080} height={1920} />
    <Composition id="RadarSld" component={RadarSld} durationInFrames={Math.round(RadarSld.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Still id="SldCoverStill" component={SldCoverStill} width={1080} height={1920} />
    <Composition id="RadarZetrix" component={RadarZetrix} durationInFrames={Math.round(RadarZetrix.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Still id="ZetrixCoverStill" component={ZetrixCoverStill} width={1080} height={1920} />
    <Composition id="RadarUmrahTransit" component={RadarUmrahTransit} durationInFrames={Math.round(RadarUmrahTransit.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Still id="UmrahCoverStill" component={UmrahCoverStill} width={1080} height={1920} />
    <Composition id="RadarPolis2097" component={RadarPolis2097} durationInFrames={Math.round(RadarPolis2097.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Still id="PolisCoverStill" component={PolisCoverStill} width={1080} height={1920} />
    <Composition id="RadarCipKlia" component={RadarCipKlia} durationInFrames={Math.round(RadarCipKlia.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Still id="CipCoverStill" component={CipCoverStill} width={1080} height={1920} />
    <Composition id="RadarTunaiBsi" component={RadarTunaiBsi} durationInFrames={Math.round(RadarTunaiBsi.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Still id="TunaiCoverStill" component={TunaiCoverStill} width={1080} height={1920} />
    <Composition id="RadarMauritius" component={RadarMauritius} durationInFrames={Math.round(RadarMauritius.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Still id="MruCoverStill" component={MruCoverStill} width={1080} height={1920} />
    <Composition id="RadarSindiketKerinchi" component={RadarSindiketKerinchi} durationInFrames={Math.round(RadarSindiketKerinchi.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarBanjir" component={RadarBanjir} durationInFrames={Math.round(RadarBanjir.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarAyam" component={RadarAyam} durationInFrames={Math.round(RadarAyam.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Still id="AyamCoverStill" component={AyamCoverStill} width={1080} height={1920} />
    <Composition id="RadarKbSentral" component={RadarKbSentral} durationInFrames={Math.round(RadarKbSentral.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarYaman" component={RadarYaman} durationInFrames={Math.round(RadarYaman.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarImigresen" component={RadarImigresen} durationInFrames={Math.round(RadarImigresen.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarKinabalu" component={RadarKinabalu} durationInFrames={Math.round(RadarKinabalu.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarStateDive" component={RadarStateDive} durationInFrames={Math.round(RadarStateDive.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    {/* mission-briefing demos: FAKE stories (CONTOH chip on every frame), mockups only */}
    <Composition id="RadarDemoDay" component={RadarDemoDay} durationInFrames={Math.round(RadarDemoDay.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarDemoNight" component={RadarDemoNight} durationInFrames={Math.round(RadarDemoNight.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarPrnMelaka" component={RadarPrnMelaka} durationInFrames={Math.round(RadarPrnMelaka.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarGajiKilang" component={RadarGajiKilang} durationInFrames={Math.round(RadarGajiKilang.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarPakistan130" component={RadarPakistan130} durationInFrames={Math.round(RadarPakistan130.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarPangan33" component={RadarPangan33} durationInFrames={Math.round(RadarPangan33.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarAkps" component={RadarAkps} durationInFrames={Math.round(RadarAkps.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarDoktor750" component={RadarDoktor750} durationInFrames={Math.round(RadarDoktor750.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarKahwin" component={RadarKahwin} durationInFrames={Math.round(RadarKahwin.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarUnhcr" component={RadarUnhcr} durationInFrames={Math.round(RadarUnhcr.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarSubang" component={RadarSubang} durationInFrames={Math.round(RadarSubang.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarPerkeso" component={RadarPerkeso} durationInFrames={Math.round(RadarPerkeso.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarPiupiu" component={RadarPiupiu} durationInFrames={Math.round(RadarPiupiu.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Still id="PiupiuRoomStill" component={PiupiuRoomStill} width={1080} height={760} />
    <Composition id="RadarRon95Bayar" component={RadarRon95Bayar} durationInFrames={Math.round(RadarRon95Bayar.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Still id="Ron95CarStill" component={Ron95CarStill} width={1080} height={700} />
    <Composition id="RadarOpr" component={RadarOpr} durationInFrames={Math.round(RadarOpr.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarWargaEmas" component={RadarWargaEmas} durationInFrames={Math.round(RadarWargaEmas.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarScamSarawak" component={RadarScamSarawak} durationInFrames={Math.round(RadarScamSarawak.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarCopImigresen" component={RadarCopImigresen} durationInFrames={Math.round(RadarCopImigresen.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarCopImigresen30" component={RadarCopImigresen30} durationInFrames={Math.round(RadarCopImigresen30.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarBanjirKs" component={RadarBanjirKs} durationInFrames={Math.round(RadarBanjirKs.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarBanjirPp" component={RadarBanjirPp} durationInFrames={Math.round(RadarBanjirPp.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
      <Composition id="RadarKonvoi" component={RadarKonvoi} durationInFrames={Math.round(RadarKonvoi.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
      <Composition id="RadarRoti" component={RadarRoti} durationInFrames={Math.round(RadarRoti.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
      <Composition id="RadarHiburan" component={RadarHiburan} durationInFrames={Math.round(RadarHiburan.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
      <Composition id="RadarPertak" component={RadarPertak} durationInFrames={Math.round(RadarPertak.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
      <Composition id="RadarRompin" component={RadarRompin} durationInFrames={Math.round(RadarRompin.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
      <Composition id="RadarNajibTahanan" component={RadarNajibTahanan} durationInFrames={Math.round(RadarNajibTahanan.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
      <Composition id="RadarNajibHari" component={RadarNajibHari} durationInFrames={Math.round(RadarNajibHari.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
      <Composition id="RadarHujan" component={RadarHujan} durationInFrames={Math.round(RadarHujan.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
      <Composition id="RadarFibre" component={RadarFibre} durationInFrames={Math.round(RadarFibre.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
      <Composition id="RadarSiber" component={RadarSiber} durationInFrames={Math.round(RadarSiber.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
      <Composition id="RadarBabi" component={RadarBabi} durationInFrames={Math.round(RadarBabi.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
      <Composition id="RadarScamBp" component={RadarScamBp} durationInFrames={Math.round(RadarScamBp.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
      <Composition id="RadarGkmp" component={RadarGkmp} durationInFrames={Math.round(RadarGkmp.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
      <Composition id="RadarKepong" component={RadarKepong} durationInFrames={Math.round(RadarKepong.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
      <Composition id="RadarSpmTampar" component={RadarSpmTampar} durationInFrames={Math.round(RadarSpmTampar.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
      <Composition id="RadarHpg" component={RadarHpg} durationInFrames={Math.round(RadarHpg.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
      <Composition id="RadarMerlimau" component={RadarMerlimau} durationInFrames={Math.round(RadarMerlimau.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
      <Composition id="RadarKatil" component={RadarKatil} durationInFrames={Math.round(RadarKatil.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
      <Composition id="RadarYaba" component={RadarYaba} durationInFrames={Math.round(RadarYaba.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
      <Composition id="RadarHungary" component={RadarHungary} durationInFrames={Math.round(RadarHungary.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
      <Composition id="RadarBanjir14" component={RadarBanjir14} durationInFrames={Math.round(RadarBanjir14.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
      <Composition id="RadarRacing" component={RadarRacing} durationInFrames={Math.round(RadarRacing.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Still id="WargaEmasChairStill" component={WargaEmasChairStill} width={1080} height={760} />
    <Composition id="RadarSusuBayi" component={RadarSusuBayi} durationInFrames={Math.round(RadarSusuBayi.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Still id="SusuReceiptStill" component={SusuReceiptStill} width={1080} height={760} />
    <Composition id="RadarNajibRumah" component={RadarNajibRumah} durationInFrames={Math.round(RadarNajibRumah.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
      <Composition id="RadarFa50Tiba" component={RadarFa50Tiba} durationInFrames={Math.round(RadarFa50Tiba.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarDemoCalm" component={RadarDemoCalm} durationInFrames={Math.round(RadarDemoCalm.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />    <Composition id="RadarDunia" component={RadarDunia} durationInFrames={Math.round(RadarDunia.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarDuniaV2" component={RadarDuniaV2} durationInFrames={Math.round(RadarDuniaV2.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarDuniaV3" component={RadarDuniaV3} durationInFrames={Math.round(RadarDuniaV3.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarDunia12" component={RadarDunia12} durationInFrames={Math.round(RadarDunia12.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarEcrlTambang" component={RadarEcrlTambang} durationInFrames={Math.round(RadarEcrlTambang.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarPasirGudangGrammar" component={RadarPasirGudangGrammar} durationInFrames={RadarPasirGudangGrammar.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarGst" component={RadarGst} durationInFrames={RadarGst.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarSamanPrabowoIce" component={RadarSamanPrabowoIce} durationInFrames={RadarSamanPrabowoIce.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: false}} />
    <Composition id="RadarFireflyIce" component={RadarFireflyIce} durationInFrames={RadarFireflyIce.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: false}} />
    <Composition id="RadarGurun" component={RadarGurun} durationInFrames={RadarGurun.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarLaosJet" component={RadarLaosJet} durationInFrames={RadarLaosJet.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarLaosJetV2" component={RadarLaosJetV2} durationInFrames={RadarLaosJetV2.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarSarawakChong" component={RadarSarawakChong} durationInFrames={RadarSarawakChong.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarSarawakChongV2" component={RadarSarawakChongV2} durationInFrames={RadarSarawakChongV2.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="KupasIntroPisa" component={KupasIntroPisa} durationInFrames={Math.round(KupasIntroPisa.dur * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="KupasPisa1" component={Pisa1Film} durationInFrames={pisa1Timeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
    <Composition id="KupasPisa2" component={Pisa2Film} durationInFrames={pisa2Timeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
    <Composition id="KupasPisa3" component={Pisa3Film} durationInFrames={pisa3Timeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
    <Composition id="KupasPisa4" component={Pisa4Film} durationInFrames={pisa4Timeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
    <Composition id="RadarPerak" component={RadarPerak} durationInFrames={RadarPerak.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarPerakGodfather" component={RadarPerakGodfather} durationInFrames={RadarPerakGodfather.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: false}} />
    <Composition id="RadarKtm" component={RadarKtm} durationInFrames={RadarKtm.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarKtmPhonk" component={RadarKtmPhonk} durationInFrames={RadarKtmPhonk.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: false}} />
    <Composition id="RadarSyabu" component={RadarSyabu} durationInFrames={RadarSyabu.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarSyabuPhonk" component={RadarSyabuPhonk} durationInFrames={RadarSyabuPhonk.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: false}} />
    <Composition id="RadarJerebuSyarikat" component={RadarJerebuSyarikat} durationInFrames={RadarJerebuSyarikat.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarJerebuSyarikatPhonk" component={RadarJerebuSyarikatPhonk} durationInFrames={RadarJerebuSyarikatPhonk.dur * FPS} fps={FPS} width={W} height={H} defaultProps={{noMusic: false}} />
    <Composition id="BrandProfile" component={BrandProfile} durationInFrames={1} fps={FPS} width={1080} height={1080} />
    <Composition id="BrandLockupDark" component={BrandLockup} durationInFrames={1} fps={FPS} width={1920} height={1080} defaultProps={{light: false}} />
    <Composition id="BrandLockupLight" component={BrandLockup} durationInFrames={1} fps={FPS} width={1920} height={1080} defaultProps={{light: true}} />
    <Composition id="BrandSting" component={BrandSting} durationInFrames={Math.round(1.5 * FPS)} fps={FPS} width={W} height={H} />
  </>
);
