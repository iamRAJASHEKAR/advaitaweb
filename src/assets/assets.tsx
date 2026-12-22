import pedalone from "./pedalfrst.webp";
import pedaltwo from "./pedaltwo.webp";
import pedalthree from "./pedalthree.webp";
import perforatedone from "./perforatedone.webp";
import perforatedtwo from "./perforatedtwo.webp";
import perforatedthree from "./perforatedthree.webp";
import perforatedfour from "./perforatedfour.webp";
import swingone from "./swingone.webp";
import swingtwo from "./swingtwo.webp";
import swingthree from "./swingthree.webp";
import femininehygieneImg from "./feminehygiene.webp";
import femininebincardImg from "./femininebincard.webp";
import hygienebininfoImg from "./hygienebininfo.webp";
import incineratorImg from "./incinirator.webp";
import incineratorDuctImg from "./inciniratorduct.webp";
import sanitaryVendingImg from "./sanitaryvendingcoin.webp";
import sanitaryPadsImg from "./sanitarypads.webp";
import pvcCurtainImg from "./pvccurtain.webp";
import polarPvcImg from "./polarpvc.webp";
import pvcRollImg from "./pvcroll.webp";
import industrialPvcImg from "./indutrialpvc.webp";
import pvcStripCurtainImg from "./pvcstripcurtain.webp";
import flyKillerImg from "./flykiller.webp";
import pvcHangerChannelImg from "./pvchangerchannel.webp";
import pvcStripHangerImg from "./pvcstriphanger.webp";
import airCurtainImg from "./aircurtain.webp";
import airCurtainBrochureImg from "./aircurtainbrochure.webp";
import flyCatcherThreeTubeImg from "./flycatcher3tube.webp";
import flyCatcherTwoTubeImg from "./flycatcher2tube.webp";
import bmwbinsImg from "./bmwbins.webp";
import bmwfourImg from "./bmwfour.webp";
import bmwthreeImg from "./bmwthree.webp";
import bmwsharpImg from "./bmwsharp.webp";
import bmwbinsThumbImg from "./bmwbinsthumb.webp";
import bmwfourThumbImg from "./bmwfourthumb.webp";
import bmwthreeThumbImg from "./bmwthreethumb.webp";
import bmwsharpThumbImg from "./bmwsharpthumb.webp";
import ssThreeInOneImg from "./images/commercial-kitchen/outdoor/ssthreeinone.png";
import ssTwoInOneImg from "./images/commercial-kitchen/outdoor/sstwoinone.png";
import frpThreeInOneImg from "./images/commercial-kitchen/outdoor/frpthreeinone.png";
import frpTwoInOneImg from "./images/commercial-kitchen/outdoor/frptwoinone.png";

export const assets = {
    pedal: [pedalone, pedaltwo, pedalthree],
    perforate: [perforatedone, perforatedtwo, perforatedthree, perforatedfour],
    swing: [swingone, swingtwo, swingthree],
    femininehygiene: [femininehygieneImg],
    femininebincard: [hygienebininfoImg, femininebincardImg],
    incinerator: [incineratorImg, incineratorDuctImg],
    sanitaryvending: [sanitaryVendingImg],
    sanitarypads: [sanitaryPadsImg],
    pvccurtain: [pvcCurtainImg],
    polarpvc: [polarPvcImg],
    pvcroll: [pvcRollImg],
    industrialpvc: [industrialPvcImg],
    pvcstripcurtain: [industrialPvcImg, pvcStripCurtainImg],
    flykiller: [flyKillerImg],
    pvchangerchannel: [pvcHangerChannelImg, pvcStripHangerImg],
    aircurtain: [airCurtainImg, airCurtainBrochureImg],
    flycatcher: [flyCatcherThreeTubeImg, flyCatcherTwoTubeImg],
    biomedicalwastebin: [bmwbinsImg],
    bmwbins: [bmwbinsImg],
    bmwfour: [bmwfourImg],
    bmwthree: [bmwthreeImg],
    bmwsharp: [bmwsharpImg],
    bmwbinsthumb: [bmwbinsThumbImg],
    bmwfourthumb: [bmwfourThumbImg],
    bmwthreethumb: [bmwthreeThumbImg],
    bmwsharpthumb: [bmwsharpThumbImg],
    ssthreeinone: [ssThreeInOneImg],
    sstwoinone: [ssTwoInOneImg],
    frpthreeinone: [frpThreeInOneImg],
    frptwoinone: [frpTwoInOneImg],
};

export type AssetName = keyof typeof assets;